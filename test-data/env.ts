import fs from 'node:fs';
import path from 'node:path';

// Load .env from the project root (Node 22 built-in, no dotenv needed).
// Values already set in the environment (e.g. CI secrets) are not overwritten.
const envFile = path.resolve(__dirname, '..', '.env');
if (fs.existsSync(envFile)) {
    process.loadEnvFile(envFile);
}

function required(name: string): string {
    const value = process.env[name];
    if (!value) {
        throw new Error(`Missing environment variable ${name}. Copy .env.example to .env and fill it in.`);
    }
    return value;
}

export const env = {
    baseURL: process.env.BASE_URL ?? 'https://www.saucedemo.com',
    standardUser: required('STD_USER'),
    password: required('STD_PASSWORD'),
    lockedOutUser: required('LOCKED_USER'),
};
