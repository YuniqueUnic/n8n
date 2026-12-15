import { VersionedNodeType } from 'n8n-workflow';
import type { INodeTypeBaseDescription, IVersionedNodeType } from 'n8n-workflow';
import { PhotonMessagingTriggerV1 } from './PhotonMessagingTriggerV1.node';
import { PhotonMessagingTriggerV2 } from './PhotonMessagingTriggerV2.node';

/**
 * Messaging (Photon) Trigger, in two versions that share one node type so existing workflows keep
 * running:
 * - Version 1: the trigger of n8n-nodes-photon 0.1.x. An optional Channels filter, empty for every
 *   channel, and no lines.
 * - Version 2: one Channel and the Lines of that channel to listen to. New triggers get this version.
 */
export class PhotonMessagingTrigger extends VersionedNodeType {
	constructor() {
		const baseDescription: INodeTypeBaseDescription = {
			displayName: 'Messaging (Photon) Trigger',
			name: 'photonMessagingTrigger',
			icon: 'file:../shared/photon.svg',
			group: ['trigger'],
			description:
				'Starts the workflow when a message arrives on the iMessage, WhatsApp, SMS or Telegram lines you choose, through Photon',
			defaultVersion: 2,
		};

		const nodeVersions: IVersionedNodeType['nodeVersions'] = {
			1: new PhotonMessagingTriggerV1(),
			2: new PhotonMessagingTriggerV2(),
		};

		super(nodeVersions, baseDescription);
	}
}
