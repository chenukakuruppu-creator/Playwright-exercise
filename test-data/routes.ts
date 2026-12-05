import { env } from './env';

/** Full URLs of the Sauce Demo pages, built from BASE_URL. */
export const routes = {
    login: `${env.baseURL}/`,
    inventory: `${env.baseURL}/inventory.html`,
    cart: `${env.baseURL}/cart.html`,
    checkoutInfo: `${env.baseURL}/checkout-step-one.html`,
    checkoutOverview: `${env.baseURL}/checkout-step-two.html`,
    checkoutComplete: `${env.baseURL}/checkout-complete.html`,
} as const;
