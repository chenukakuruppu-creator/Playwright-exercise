import { messages } from './messages';

export type Customer = { firstName: string; lastName: string; postalCode: string };

export const customers = {
    valid: { firstName: 'John', lastName: 'Doe', postalCode: '10115' },
} satisfies Record<string, Customer>;

/** Each case leaves one field empty and names the error Sauce Demo shows. */
export const missingCustomerInfo: Array<Customer & { error: string }> = [
    { ...customers.valid, firstName: '', error: messages.checkout.firstNameRequired },
    { ...customers.valid, lastName: '', error: messages.checkout.lastNameRequired },
    { ...customers.valid, postalCode: '', error: messages.checkout.postalCodeRequired },
];
