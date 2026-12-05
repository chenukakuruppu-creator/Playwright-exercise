import { env } from './env';

export type User = { username: string; password: string };

export const users = {
    standard: { username: env.standardUser, password: env.password },
    lockedOut: { username: env.lockedOutUser, password: env.password },

    // Deliberately wrong values for negative tests (not secrets).
    wrongPassword: { username: env.standardUser, password: 'wrong_password' },
    wrongUsername: { username: 'unknown_user', password: env.password },
    invalid: { username: 'randomuser', password: 'randompassword' },
} satisfies Record<string, User>;
