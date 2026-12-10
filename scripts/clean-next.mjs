import { existsSync, readdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';

const distDir = join(process.cwd(), '.next');

// Keep Next.js's own cleanDistDir exclusions while pre-removing stale build
// outputs with fs.rmSync. On Windows inside OneDrive, cloud-synced folders are
// NTFS ReparsePoints where Dirent.isDirectory() returns false, which causes
// Next.js's recursiveDelete to call unlinkSync on directories and throw EPERM.
const preservedEntries = new Set([
  'cache',
  'dev',
  'diagnostics',
  'lock',
  'trace',
]);

if (existsSync(distDir)) {
  for (const entry of readdirSync(distDir, { withFileTypes: true })) {
    if (preservedEntries.has(entry.name)) {
      continue;
    }

    rmSync(join(distDir, entry.name), {
      recursive: true,
      force: true,
      maxRetries: 5,
      retryDelay: 100,
    });
  }
}
