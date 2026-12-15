// package.json is part of the TypeScript program (tsconfig "include"), so the build emits it as
// dist/package.json and this import resolves there in the published package too. Reading the
// name and version from it keeps the User-Agent in step with every release, and names the package
// that sent the request (this file is copied into every package by scripts/sync-shared.mjs).
import packageJson from '../../package.json';

export const PACKAGE_NAME: string = packageJson.name;
export const PACKAGE_VERSION: string = packageJson.version;
export const USER_AGENT = `${PACKAGE_NAME}/${PACKAGE_VERSION}`;

/**
 * The credential type each package declares (credentials/*.credentials.ts in it). n8n refuses two
 * installed packages that declare the same credential type, so every package has its own. The shared
 * code reads the name of the package it was copied into; tests load shared/ with its own
 * package.json, which has no entry here, so they get the name n8n-nodes-photon declares.
 */
export const CREDENTIAL_NAMES: Record<string, string> = {
	'n8n-nodes-photon': 'photonOAuth2Api',
	'n8n-nodes-imessage': 'photonIMessageOAuth2Api',
	'n8n-nodes-photon-imessage': 'photonImessageOAuth2Api',
	'n8n-nodes-photon-whatsapp': 'photonWhatsappOAuth2Api',
	'n8n-nodes-photon-sms': 'photonSmsOAuth2Api',
	'n8n-nodes-photon-telegram': 'photonTelegramOAuth2Api',
};

// The shared stub (tests) is the only package allowed to fall back. Any other unknown name is a
// renamed or new package that forgot its entry above, so fail at load rather than call the wrong credential.
function resolveCredentialName(): string {
	const name = CREDENTIAL_NAMES[PACKAGE_NAME];
	if (name) return name;
	if (PACKAGE_NAME === 'n8n-nodes-photon-shared') return 'photonOAuth2Api';
	throw new Error(`No credential type is registered for package "${PACKAGE_NAME}". Add it to CREDENTIAL_NAMES in constants.ts.`);
}

export const CREDENTIAL_NAME: string = resolveCredentialName();

/** Webhook payload version every trigger subscribes with. */
export const API_VERSION = '2026-07-01';

/** Photon's API, used when the credential has no Custom API URL. */
export const DEFAULT_API_BASE_URL = 'https://api.photon.codes';
