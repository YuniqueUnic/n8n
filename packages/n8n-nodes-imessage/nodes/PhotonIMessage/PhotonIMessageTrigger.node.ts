import { VersionedNodeType } from 'n8n-workflow';
import type { INodeTypeBaseDescription, IVersionedNodeType } from 'n8n-workflow';
import { PhotonIMessageTriggerV1 } from './PhotonIMessageTriggerV1.node';
import { PhotonIMessageTriggerV2 } from './PhotonIMessageTriggerV2.node';

/**
 * iMessage Trigger, in two versions that share one node type so existing workflows keep running:
 * - Version 1: the Photon v1 trigger ("iMessage by Photon Trigger", API key credential), as
 *   published in n8n-nodes-imessage 0.3.6. Kept unchanged for workflows built with it.
 * - Version 2: the Photon v2 trigger (OAuth credential). New triggers get this version.
 *
 * Note: n8n-nodes-imessage 1.0.0 and 1.0.1 (since rolled back) shipped their trigger as version 1,
 * so workflows saved with those builds open as the 0.3.6 version 1 trigger above, with 1.0.x
 * parameters and a missing credential. They must add the trigger again.
 */
export class PhotonIMessageTrigger extends VersionedNodeType {
	constructor() {
		const baseDescription: INodeTypeBaseDescription = {
			displayName: 'iMessage Trigger',
			name: 'photonIMessageTrigger',
			icon: { light: 'file:imessage.svg', dark: 'file:imessage.dark.svg' },
			group: ['trigger'],
			description: 'Starts the workflow when an iMessage arrives, is delivered or fails, through Photon',
			defaultVersion: 2,
		};

		const nodeVersions: IVersionedNodeType['nodeVersions'] = {
			1: new PhotonIMessageTriggerV1(),
			2: new PhotonIMessageTriggerV2(),
		};

		super(nodeVersions, baseDescription);
	}
}
