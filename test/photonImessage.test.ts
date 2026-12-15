/* eslint-disable @n8n/community-nodes/no-restricted-imports, @n8n/community-nodes/no-restricted-globals --
 * This test reads the packages' files. It is not published.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { INodeTypeDescription } from 'n8n-workflow';
import { describe, expect, it } from 'vitest';
import { PhotonIMessageTriggerV2 } from '../packages/n8n-nodes-imessage/nodes/PhotonIMessage/PhotonIMessageTriggerV2.node';
import { PhotonIMessageV2 } from '../packages/n8n-nodes-imessage/nodes/PhotonIMessage/PhotonIMessageV2.node';
import { PhotonImessage } from '../packages/n8n-nodes-photon-imessage/nodes/PhotonImessage/PhotonImessage.node';
import { PhotonImessageTrigger } from '../packages/n8n-nodes-photon-imessage/nodes/PhotonImessage/PhotonImessageTrigger.node';

const ROOT = join(__dirname, '..');
const COPY = join(ROOT, 'packages/n8n-nodes-photon-imessage/nodes/PhotonImessage');
const ORIGINAL = join(ROOT, 'packages/n8n-nodes-imessage/nodes/PhotonIMessage');

function read(path: string): string {
	return readFileSync(path, 'utf8');
}

/** A codex file without its `node` field, which names the node type. */
function codex(path: string) {
	const { node: _node, ...rest } = JSON.parse(read(path)) as Record<string, unknown>;
	return rest;
}

/** The V2 original's source with its identity swapped for the copy's. */
function asCopy(source: string, kind: '' | 'Trigger'): string {
	return source
		.replaceAll(`PhotonIMessage${kind}V2`, `PhotonImessage${kind}`)
		.replaceAll(`name: 'photonIMessage${kind}'`, `name: 'photonImessage${kind}'`)
		.replaceAll('version: 2,', 'version: 1,')
		.replaceAll('photonIMessageOAuth2Api', 'photonImessageOAuth2Api');
}

/** Everything but what names the node type in its own package. */
function withoutIdentity(description: INodeTypeDescription) {
	const { name: _name, version: _version, credentials: _credentials, ...rest } = description;
	return rest;
}

// n8n-nodes-photon-imessage carries iMessage until n8n-nodes-imessage (version 2 of the same
// node) can be published. The two must offer the same node, so a workflow moves between them by
// swapping the node and its credential only.
describe('n8n-nodes-photon-imessage', () => {
	it('has the iMessage node of n8n-nodes-imessage version 2, under its own name and credential', () => {
		const node = new PhotonImessage();
		expect(node.description.name).toBe('photonImessage');
		expect(node.description.version).toBe(1);
		expect(node.description.credentials).toEqual([
			{ name: 'photonImessageOAuth2Api', required: true },
		]);
		expect(withoutIdentity(node.description)).toEqual(
			withoutIdentity(new PhotonIMessageV2().description),
		);
		expect(Object.keys(node.methods.loadOptions)).toEqual(
			Object.keys(new PhotonIMessageV2().methods.loadOptions),
		);
	});

	it('has the iMessage Trigger of n8n-nodes-imessage version 2, under its own name and credential', () => {
		const trigger = new PhotonImessageTrigger();
		expect(trigger.description.name).toBe('photonImessageTrigger');
		expect(trigger.description.version).toBe(1);
		expect(trigger.description.credentials).toEqual([
			{ name: 'photonImessageOAuth2Api', required: true },
		]);
		expect(withoutIdentity(trigger.description)).toEqual(
			withoutIdentity(new PhotonIMessageTriggerV2().description),
		);
		expect(Object.keys(trigger.methods.loadOptions)).toEqual(
			Object.keys(new PhotonIMessageTriggerV2().methods.loadOptions),
		);
	});

	it('has the codex files of n8n-nodes-imessage, but for the node', () => {
		expect(codex(join(COPY, 'PhotonImessage.node.json'))).toEqual(
			codex(join(ORIGINAL, 'PhotonIMessage.node.json')),
		);
		expect(codex(join(COPY, 'PhotonImessageTrigger.node.json'))).toEqual(
			codex(join(ORIGINAL, 'PhotonIMessageTrigger.node.json')),
		);
	});

	it('has the source of n8n-nodes-imessage version 2, but for its identity', () => {
		expect(read(join(COPY, 'PhotonImessage.node.ts'))).toBe(
			asCopy(read(join(ORIGINAL, 'PhotonIMessageV2.node.ts')), ''),
		);
		expect(read(join(COPY, 'PhotonImessageTrigger.node.ts'))).toBe(
			asCopy(read(join(ORIGINAL, 'PhotonIMessageTriggerV2.node.ts')), 'Trigger'),
		);
	});
});
