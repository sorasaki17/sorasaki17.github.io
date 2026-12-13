import { execSync } from 'node:child_process';
import fs from 'node:fs';

export function getLastModifiedDate(filePath?: string): Date | null {
  if (!filePath) return null;

  try {
    const gitDate = execSync(`git log -1 --format=%cI -- "${filePath}"`, {
      encoding: 'utf-8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();

    if (gitDate) {
      return new Date(gitDate);
    }
  } catch {
  }

  try {
    const stats = fs.statSync(filePath);
    return stats.mtime;
  } catch {
    return null;
  }
}