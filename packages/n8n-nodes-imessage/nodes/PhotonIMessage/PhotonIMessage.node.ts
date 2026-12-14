import { VersionedNodeType } from 'n8n-workflow';
import type { INodeTypeBaseDescription, IVersionedNodeType } from 'n8n-workflow';
import { PhotonIMessageV1 } from './PhotonIMessageV1.node';
import { PhotonIMessageV2 } from './PhotonIMessageV2.node';

/**
 * iMessage, in two versions that share one node type so existing workflows keep running:
 * - Version 1: the Photon v1 node ("iMessage by Photon", API key credential), as published in
 *   n8n-nodes-imessage 0.3.6. Kept unchanged for workflows built with it.
 * - Version 2: the Photon v2 node (OAuth credential). New nodes get this version.
 *
 * Note: n8n-nodes-imessage 1.0.0 and 1.0.1 (since rolled back) shipped a different node as
 * version 2 (with the photonSpectrumApi credential); workflows saved with those builds open as this
 * version 2 with a missing credential. Their iMessage Typing node (photonIMessageTyping) no longer
 * exists, and their trigger was version 1, so it opens as the 0.3.6 version 1 trigger.
 */
export class PhotonIMessage extends VersionedNodeType {
	constructor() {
		const baseDescription: INodeTypeBaseDescription = {
			displayName: 'iMessage',
			name: 'photonIMessage',
			icon: { light: 'file:imessage.svg', dark: 'file:imessage.dark.svg' },
			group: ['output'],
			description: 'Send and receive iMessages through Photon',
			defaultVersion: 2,
		};

		const nodeVersions: IVersionedNodeType['nodeVersions'] = {
			1: new PhotonIMessageV1(),
			2: new PhotonIMessageV2(),
		};

		super(nodeVersions, baseDescription);
	}
}
