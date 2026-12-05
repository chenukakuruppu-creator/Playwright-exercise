import './env'; // loads .env

/**
 * FitConnect QA logins, read from .env (never hardcode them).
 * If any are missing, the FitConnect tests are skipped instead of failing.
 */
const vars = {
    baseURL: process.env.FITCONNECT_BASE_URL,
    adminEmail: process.env.FITCONNECT_ADMIN_EMAIL,
    adminPassword: process.env.FITCONNECT_ADMIN_PASSWORD,
    branchAdminEmail: process.env.FITCONNECT_BRANCH_ADMIN_EMAIL,
    branchAdminPassword: process.env.FITCONNECT_BRANCH_ADMIN_PASSWORD,
    coachEmail: process.env.FITCONNECT_COACH_EMAIL,
    coachPassword: process.env.FITCONNECT_COACH_PASSWORD,
};

export const fitconnectConfigured = Object.values(vars).every(Boolean);

export const fitconnect = {
    loginUrl: `${vars.baseURL}/auth/login`,
    dashboardUrl: `${vars.baseURL}/dashboard`,
    admin: { email: vars.adminEmail ?? '', password: vars.adminPassword ?? '' },
    branchAdmin: { email: vars.branchAdminEmail ?? '', password: vars.branchAdminPassword ?? '' },
    coach: { email: vars.coachEmail ?? '', password: vars.coachPassword ?? '' },

    // Deliberately wrong values for negative tests (not secrets).
    invalid: { email: 'test@example.com', password: 'testpassword' },
    resetEmail: 'johndoe@example.com',
};
