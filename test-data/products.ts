export type Product = {
    name: string;
    price: string;
    description: string;
};

export const products = {
    backpack: {
        name: 'Sauce Labs Backpack',
        price: '$29.99',
        description:
            'carry.allTheThings() with the sleek, streamlined Sly Pack that melds uncompromising style with unequaled laptop and tablet protection.',
    },
    bikeLight: {
        name: 'Sauce Labs Bike Light',
        price: '$9.99',
        description:
            "A red light isn't the only light you'll need on the road. Water-resistant with 3 lighting modes, 1 AAA battery included.",
    },
} satisfies Record<string, Product>;
