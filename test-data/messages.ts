export const messages = {
    login: {
        invalidCredentials: 'Epic sadface: Username and password do not match any user in this service',
        lockedOut: 'Epic sadface: Sorry, this user has been locked out.',
    },
    checkout: {
        firstNameRequired: 'Error: First Name is required',
        lastNameRequired: 'Error: Last Name is required',
        postalCodeRequired: 'Error: Postal Code is required',
    },
    order: {
        completeHeader: 'Thank you for your order!',
        completeText: 'Your order has been dispatched',
    },
} as const;
