import type { INodeType, INodeTypeDescription } from 'n8n-workflow';
import { describe, expect, it } from 'vitest';
import { PhotonIMessageApi } from '../packages/n8n-nodes-imessage/credentials/PhotonIMessageApi.credentials';
import { PhotonIMessage } from '../packages/n8n-nodes-imessage/nodes/PhotonIMessage/PhotonIMessage.node';
import { PhotonIMessageTrigger } from '../packages/n8n-nodes-imessage/nodes/PhotonIMessage/PhotonIMessageTrigger.node';
import { PhotonIMessageTriggerV1 } from '../packages/n8n-nodes-imessage/nodes/PhotonIMessage/PhotonIMessageTriggerV1.node';
import { PhotonIMessageV1 } from '../packages/n8n-nodes-imessage/nodes/PhotonIMessage/PhotonIMessageV1.node';
import { PhotonIMessageTriggerV2 } from '../packages/n8n-nodes-imessage/nodes/PhotonIMessage/PhotonIMessageTriggerV2.node';
import { PhotonIMessageV2 } from '../packages/n8n-nodes-imessage/nodes/PhotonIMessage/PhotonIMessageV2.node';
import published from './fixtures/imessage-v0.3.6.json';

/** As n8n stores it: plain JSON. */
const plain = (value: unknown) => JSON.parse(JSON.stringify(value)) as unknown;

describe('n8n-nodes-imessage node versions', () => {
	it.each([
		['photonIMessage', new PhotonIMessage(), 'iMessage'],
		['photonIMessageTrigger', new PhotonIMessageTrigger(), 'iMessage Trigger'],
	])('%s has versions 1 and 2, and new nodes get 2', (name, node, displayName) => {
		expect(node.description).toMatchObject({ name, displayName, defaultVersion: 2 });
		expect(Object.keys(node.nodeVersions).map(Number)).toEqual([1, 2]);
		expect(node.currentVersion).toBe(2);
		for (const [version, versionNode] of Object.entries(node.nodeVersions)) {
			expect(versionNode.description.name).toBe(name);
			expect(versionNode.description.version).toBe(Number(version));
		}
	});

	it('runs the Photon v2 node and trigger, with the iMessage OAuth2 credential, as version 2', () => {
		const node = new PhotonIMessage().nodeVersions[2] as INodeType;
		const trigger = new PhotonIMessageTrigger().nodeVersions[2] as INodeType;
		expect(node).toBeInstanceOf(PhotonIMessageV2);
		expect(trigger).toBeInstanceOf(PhotonIMessageTriggerV2);
		for (const each of [node, trigger]) {
			expect(each.description.credentials).toEqual([{ name: 'photonIMessageOAuth2Api', required: true }]);
		}
	});
});

describe('n8n-nodes-imessage node version 1', () => {
	// Workflows saved with n8n-nodes-imessage 0.3.6 open as version 1, so it must stay exactly what
	// 0.3.6 published: the same parameters, defaults, credential and webhook.
	it('is the published 0.3.6 iMessage by Photon node', () => {
		const node = new PhotonIMessage().nodeVersions[1] as INodeType;
		expect(node).toBeInstanceOf(PhotonIMessageV1);
		expect(plain(node.description)).toEqual(published.node);
		expect(typeof node.execute).toBe('function');
	});

	it('is the published 0.3.6 trigger, without usableAsTool (a trigger is never a tool)', () => {
		const trigger = new PhotonIMessageTrigger().nodeVersions[1] as INodeType;
		expect(trigger).toBeInstanceOf(PhotonIMessageTriggerV1);
		const { usableAsTool, ...rest } = published.trigger as Partial<INodeTypeDescription>;
		expect(usableAsTool).toBe(true);
		expect(plain(trigger.description)).toEqual(rest);
		expect(typeof trigger.webhook).toBe('function');
		expect(Object.keys(trigger.webhookMethods?.default ?? {}).sort()).toEqual([
			'checkExists',
			'create',
			'delete',
		]);
	});

	it('keeps the published 0.3.6 credential', () => {
		const credential = new PhotonIMessageApi();
		expect(
			plain({
				name: credential.name,
				displayName: credential.displayName,
				icon: credential.icon,
				documentationUrl: credential.documentationUrl,
				properties: credential.properties,
				authenticate: credential.authenticate,
				test: credential.test,
			}),
		).toEqual(published.credential);
	});
});
