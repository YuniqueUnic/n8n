import { describe, expect, it } from 'vitest';
import packageJson from '../shared/package.json';
import { PACKAGE_NAME, PACKAGE_VERSION, USER_AGENT } from '../shared/nodes/shared/constants';

describe('package constants', () => {
	// Tests load shared/ directly, so package.json here is shared/package.json. In a published
	// package it is that package's own package.json (see constants.ts).
	it('take the name and version from package.json', () => {
		expect(PACKAGE_NAME).toBe(packageJson.name);
		expect(PACKAGE_VERSION).toBe(packageJson.version);
		expect(USER_AGENT).toBe(`${packageJson.name}/${packageJson.version}`);
	});
});
