import { existsSync, mkdirSync } from 'fs';
import { join } from 'path';

export function ensureDirectoryExists(directory: string): void {
  if (!existsSync(directory)) {
    mkdirSync(directory, { recursive: true });
  }
}

export function generateFilename(prefix: string, extension = 'csv'): string {
  const now = new Date();
  const dateStr = now.toISOString()
    .replace(/[:.]/g, '-')
    .replace('T', '_')
    .slice(0, 19); // Format: YYYY-MM-DDTHH-MM-SS
    
  return `${prefix}_${dateStr}.${extension}`;
}

export function getDataDirectory(): string {
  const dataDir = join(process.cwd(), 'data');
  ensureDirectoryExists(dataDir);
  return dataDir;
}
