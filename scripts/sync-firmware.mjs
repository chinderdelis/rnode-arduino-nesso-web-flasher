import { createHash } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const RELEASE_TAG = "nesso-n1-fw-1.86";
const VERSION = "1.86";
const ASSET = "rnode_firmware_nesso_n1.zip";
const SHA256 = "7666de1e118ed34cc9a19b351c92b773a9a0b4aef3cd647296015acc96f1fe91";

const releaseUrl =
  `https://github.com/chinderdelis/rnode-arduino-nesso-n1/releases/download/${RELEASE_TAG}/${ASSET}`;

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const destination = join(root, "firmware", VERSION, ASSET);

const response = await fetch(releaseUrl, { redirect: "follow" });
if (!response.ok) {
  throw new Error(`download failed: HTTP ${response.status} from ${releaseUrl}`);
}

const data = Buffer.from(await response.arrayBuffer());
const actual = createHash("sha256").update(data).digest("hex");
if (actual !== SHA256) {
  throw new Error(`sha256 mismatch: expected ${SHA256}, got ${actual}`);
}

await mkdir(dirname(destination), { recursive: true });
await writeFile(destination, data);

console.log(`wrote ${destination} (${data.length} bytes)`);
console.log(`sha256 ${actual} OK`);
