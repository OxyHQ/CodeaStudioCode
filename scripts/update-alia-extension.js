#!/usr/bin/env node

/**
 * Updates the Alia Codea extension SHA256 in product.json
 * Usage: node scripts/update-alia-extension.js [version]
 * If no version is provided, fetches the latest release
 */

import { createHash } from 'crypto';
import { readFileSync, writeFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');
const productJsonPath = join(root, 'product.json');

async function getLatestRelease() {
	const response = await fetch('https://api.github.com/repos/OxyHQ/codea-ai-extension/releases/latest');
	if (!response.ok) {
		throw new Error(`Failed to fetch latest release: ${response.statusText}`);
	}
	return await response.json();
}

async function getReleaseByTag(tag) {
	const response = await fetch(`https://api.github.com/repos/OxyHQ/codea-ai-extension/releases/tags/${tag}`);
	if (!response.ok) {
		throw new Error(`Failed to fetch release ${tag}: ${response.statusText}`);
	}
	return await response.json();
}

async function downloadAndHash(url) {
	console.log(`Downloading ${url}...`);
	const response = await fetch(url, {
		headers: {
			'Accept': 'application/octet-stream'
		}
	});

	if (!response.ok) {
		throw new Error(`Failed to download: ${response.statusText}`);
	}

	const buffer = Buffer.from(await response.arrayBuffer());
	const hash = createHash('sha256');
	hash.update(buffer);
	return hash.digest('hex');
}

async function main() {
	const version = process.argv[2];

	let release;
	if (version) {
		console.log(`Fetching release for version ${version}...`);
		release = await getReleaseByTag(`v${version}`);
	} else {
		console.log('Fetching latest release...');
		release = await getLatestRelease();
	}

	console.log(`Found release: ${release.name} (${release.tag_name})`);

	// Find the .vsix asset
	const vsixAsset = release.assets.find(asset => asset.name.endsWith('.vsix'));
	if (!vsixAsset) {
		throw new Error('No .vsix file found in release assets');
	}

	console.log(`Found VSIX: ${vsixAsset.name}`);

	// Download and calculate SHA256
	const sha256 = await downloadAndHash(vsixAsset.browser_download_url);
	console.log(`SHA256: ${sha256}`);

	// Read product.json
	const productJson = JSON.parse(readFileSync(productJsonPath, 'utf8'));

	// Find and update the Alia extension
	const extension = productJson.builtInExtensions?.find(ext => ext.name === 'Oxy.alia-codea');
	if (!extension) {
		throw new Error('Alia extension not found in product.json');
	}

	const oldVersion = extension.version;
	const oldSha = extension.sha256;

	extension.version = release.tag_name.replace(/^v/, '');
	extension.sha256 = sha256;

	// Write back to product.json
	writeFileSync(productJsonPath, JSON.stringify(productJson, null, '\t') + '\n');

	console.log('\n✓ Updated product.json:');
	console.log(`  Version: ${oldVersion} → ${extension.version}`);
	console.log(`  SHA256:  ${oldSha}`);
	console.log(`        → ${sha256}`);
}

main().catch(err => {
	console.error('Error:', err.message);
	process.exit(1);
});
