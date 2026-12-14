// package.json is part of the TypeScript program (tsconfig "include"), so the build emits it as
// dist/package.json and this import resolves there in the published package too. Reading the
// version from it keeps the User-Agent in step with every release.
import packageJson from '../../package.json';

export const PACKAGE_NAME = 'n8n-nodes-photon';
export const PACKAGE_VERSION: string = packageJson.version;
export const USER_AGENT = `${PACKAGE_NAME}/${PACKAGE_VERSION}`;

export const CREDENTIAL_NAME = 'photonOAuth2Api';

/**
 * The Photon API version (date) this package is written against. Sent as the Photon-Version header
 * on every request (transport.ts, and inlined in the credential test) and used as the webhook
 * payload version every trigger subscribes with.
 */
export const API_VERSION = '2026-07-01';

/** Header that pins the API version. Photon rejects requests without it (400 INVALID_API_VERSION). */
export const API_VERSION_HEADER = 'Photon-Version';

/** Photon's API, used when the credential has no Custom API URL. */
export const DEFAULT_API_BASE_URL = 'https://api.photon.codes';
