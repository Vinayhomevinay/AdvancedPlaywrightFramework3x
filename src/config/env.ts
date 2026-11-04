import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(__dirname, '../../.env') });

export function envOr(name: string, fallback: string): string {
    const value = process.env[name];
    return value ? value : fallback;
}
