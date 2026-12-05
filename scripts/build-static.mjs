import { cp, mkdir, readdir, rm, stat } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { join } from "node:path";

const root = fileURLToPath(new URL("..", import.meta.url));
const dist = join(root, "dist");

const files = ["index.html", "reticulum_logo_512.png", "LICENSE", "NOTICE"];
const dirs = ["js", "firmware"];

await rm(dist, { recursive: true, force: true });
await mkdir(dist, { recursive: true });

for (const file of files) {
    await cp(join(root, file), join(dist, file));
}

for (const dir of dirs) {
    await cp(join(root, dir), join(dist, dir), { recursive: true });
}

async function total(dir) {
    let files = 0;
    let bytes = 0;
    for (const entry of await readdir(dir, { withFileTypes: true })) {
        const path = join(dir, entry.name);
        if (entry.isDirectory()) {
            const nested = await total(path);
            files += nested.files;
            bytes += nested.bytes;
        } else {
            files += 1;
            bytes += (await stat(path)).size;
        }
    }
    return { files, bytes };
}

const result = await total(dist);
console.log(`Built ${dist}`);
console.log(`${result.files} files, ${result.bytes} bytes`);
