import type { IDataObject, IHookFunctions, INodeType, IWebhookFunctions } from 'n8n-workflow';
import { createHmac } from 'node:crypto';
import { describe, expect, it, vi } from 'vitest';
import { PhotonMessagingTrigger } from '../packages/n8n-nodes-photon/nodes/PhotonMessaging/PhotonMessagingTrigger.node';
import { PhotonMessagingTriggerV1 } from '../packages/n8n-nodes-photon/nodes/PhotonMessaging/PhotonMessagingTriggerV1.node';
import { PhotonMessagingTriggerV2 } from '../packages/n8n-nodes-photon/nodes/PhotonMessaging/PhotonMessagingTriggerV2.node';
import { ALL_CHANNELS } from '../shared/nodes/shared/channels';
import { handleWebhook } from '../shared/nodes/shared/factory/trigger';
import published from './fixtures/photon-messaging-trigger-v0.1.2.json';

/** As n8n stores it: plain JSON. */
const plain = (value: unknown) => JSON.parse(JSON.stringify(value)) as unknown;

const LEGACY = { legacyChannelFilter: true };
const PROJECT = 'pho_prj_01kyx9xp00e008000000000001';
const SECRET_BYTES = Buffer.from('trigger-test-secret');
const SECRET = `whsec_${SECRET_BYTES.toString('base64')}`;

describe('Messaging (Photon) Trigger versions', () => {
	it('has versions 1 and 2, and new triggers get 2', () => {
		const trigger = new PhotonMessagingTrigger();
		expect(trigger.description).toMatchObject({
			name: 'photonMessagingTrigger',
			displayName: 'Messaging (Photon) Trigger',
			defaultVersion: 2,
		});
		expect(Object.keys(trigger.nodeVersions).map(Number)).toEqual([1, 2]);
		expect(trigger.currentVersion).toBe(2);
		expect(trigger.nodeVersions[1]).toBeInstanceOf(PhotonMessagingTriggerV1);
		expect(trigger.nodeVersions[2]).toBeInstanceOf(PhotonMessagingTriggerV2);
		for (const [version, node] of Object.entries(trigger.nodeVersions)) {
			expect(node.description.name).toBe('photonMessagingTrigger');
			expect(node.description.version).toBe(Number(version));
		}
	});

	it('version 1 is the 0.1.2 trigger: the same parameters, defaults, credential and webhook', () => {
		const v1 = new PhotonMessagingTrigger().nodeVersions[1] as INodeType;
		expect(plain(v1.description)).toEqual(published.trigger);
		expect(typeof v1.webhook).toBe('function');
		expect(Object.keys(v1.webhookMethods?.default ?? {}).sort()).toEqual([
			'checkExists',
			'create',
			'delete',
		]);
	});

	it('version 1 has the Channels filter and the Telegram notice, and no Channel or Lines', () => {
		const v1 = new PhotonMessagingTrigger().nodeVersions[1] as INodeType;
		const names = v1.description.properties.map((property) => property.name);
		expect(names).toContain('channels');
		expect(names).toContain('telegramNotice');
		expect(names).not.toContain('channel');
		expect(names).not.toContain('lines');
		expect(v1.methods?.loadOptions).not.toHaveProperty('getLines');
	});

	it('version 2 requires a Channel and its Lines', () => {
		const v2 = new PhotonMessagingTrigger().nodeVersions[2] as INodeType;
		const names = v2.description.properties.map((property) => property.name);
		expect(names).not.toContain('channels');
		expect(v2.description.properties.find((p) => p.name === 'channel')?.required).toBe(true);
		expect(v2.description.properties.find((p) => p.name === 'lines')?.required).toBe(true);
	});
});

function delivery(opts: {
	platform: string;
	channels?: string[];
	id?: string;
	extra?: Record<string, unknown>;
}) {
	const event = {
		id: opts.id ?? 'evt_01',
		type: 'message.received',
		apiVersion: '2026-07-01',
		timestamp: new Date().toISOString(),
		data: {
			projectId: PROJECT,
			object: {
				id: 'pho_msg_01',
				platform: opts.platform,
				status: 'received',
				content: { type: 'text', format: 'plain', text: 'hello' },
				sentBy: { id: 'pho_usr_h', handle: '+14155550123', kind: 'human', details: {} },
				receivedBy: { id: 'pho_usr_l', handle: '+14155550000', kind: 'agent', details: {} },
				space: { id: 'pho_spc_01', kind: 'direct' },
				timestamps: { receivedAt: '2026-11-25T00:00:00.000Z' },
			},
		},
	};
	const body = Buffer.from(JSON.stringify(event));
	const timestamp = String(Math.floor(Date.now() / 1000));
	const signature = createHmac('sha256', SECRET_BYTES)
		.update(`${event.id}.${timestamp}.`)
		.update(body)
		.digest('base64');
	const staticData: IDataObject = {
		destination: {
			id: 'dst_1',
			signingSecret: SECRET,
			url: 'https://n8n.example/webhook',
			projectId: PROJECT,
			events: ['message.received'],
		},
	};
	const status = vi.fn();
	const json = vi.fn();
	status.mockReturnValue({ json });
	// A version 1 workflow has Channels, and neither Channel nor Lines.
	const parameters: Record<string, unknown> = {
		events: ['message.received'],
		channels: opts.channels,
		options: {},
		...opts.extra,
	};
	const ctx = {
		getResponseObject: () => ({ status, setHeader: vi.fn() }),
		getRequestObject: () => ({ rawBody: body }),
		getWorkflowStaticData: () => staticData,
		getHeaderData: () => ({
			'webhook-id': event.id,
			'webhook-timestamp': timestamp,
			'webhook-signature': `v1,${signature}`,
		}),
		getNodeParameter: (name: string, fallback?: unknown) => parameters[name] ?? fallback,
		getNode: () => ({ name: 'Trigger' }),
		helpers: { returnJsonArray: (items: IDataObject[]) => items.map((item) => ({ json: item })) },
	} as unknown as IWebhookFunctions;
	return { ctx, json };
}

describe('Messaging (Photon) Trigger version 1 behaviour', () => {
	it('applies the Channels filter on the Messaging trigger', async () => {
		const skipped = delivery({ platform: 'sms', channels: ['imessage'] });
		expect((await handleWebhook(skipped.ctx, ALL_CHANNELS, LEGACY)).workflowData).toBeUndefined();
		expect(skipped.json).toHaveBeenCalledWith({ received: true, skipped: 'channel' });

		const kept = delivery({ platform: 'sms', channels: ['sms'] });
		expect((await handleWebhook(kept.ctx, ALL_CHANNELS, LEGACY)).workflowData).toBeDefined();
	});

	it('runs for every channel, on every line, when Channels is empty', async () => {
		for (const [index, platform] of ALL_CHANNELS.map((channel) => channel.platform).entries()) {
			const { ctx } = delivery({ platform, id: `evt_${index}` });
			expect((await handleWebhook(ctx, ALL_CHANNELS, LEGACY)).workflowData, platform).toBeDefined();
		}
	});

	it('activates without lines: no lookup, no "Choose at least one line" error', async () => {
		const staticData: IDataObject = {};
		const http = vi.fn(async (_credential: string, options: { method?: string; url: string }) => {
			if (options.url.endsWith('/webhooks/destinations') || options.method === 'POST') {
				throw new Error('stop at the destination');
			}
			throw new Error(`unexpected request ${options.url}`);
		});
		const parameters: Record<string, unknown> = {
			project: PROJECT,
			events: ['message.received'],
			channels: ['sms'],
			options: {},
		};
		const ctx = {
			getNodeParameter: (name: string, fallback?: unknown) => parameters[name] ?? fallback,
			getNode: () => ({ name: 'Trigger' }),
			getWorkflowStaticData: () => staticData,
			getNodeWebhookUrl: () => 'https://n8n.example/webhook/abc',
			getWorkflow: () => ({ id: 'wf_1', name: 'Workflow' }),
			getCredentials: async () => ({
				useCustomApiUrl: true,
				customApiUrl: 'https://api.staging.photon.codes',
			}),
			helpers: { httpRequestWithAuthentication: http },
		} as unknown as IHookFunctions;
		const error = await new PhotonMessagingTriggerV1()
			.webhookMethods!.default!.create!.call(ctx)
			.catch((e: unknown) => e);
		// It got as far as creating the destination: the only request was that POST, and it is not a
		// line error.
		expect((error as Error).message).toBe('stop at the destination');
		expect(http).toHaveBeenCalledTimes(1);
		expect(staticData.lineHandles).toEqual({});
	});
});

describe('Messaging (Photon) Trigger version 2 with no lines at delivery', () => {
	const V2 = {};

	it('skips when lines are required and empty', async () => {
		const { ctx, json } = delivery({
			platform: 'sms',
			extra: { channel: 'sms', lines: [] },
		});
		expect((await handleWebhook(ctx, ALL_CHANNELS, V2)).workflowData).toBeUndefined();
		expect(json).toHaveBeenCalledWith({ received: true, skipped: 'line' });
	});

	it('emits when lines are optional and empty (single-channel trigger)', async () => {
		const sms = ALL_CHANNELS.filter((channel) => channel.platform === 'sms');
		const { ctx } = delivery({ platform: 'sms', extra: { options: {} } });
		expect((await handleWebhook(ctx, sms, V2)).workflowData).toBeDefined();
	});
});
