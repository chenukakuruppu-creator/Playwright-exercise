Preconditions and data

Use a fresh app state and log in as standard_user.
Use at least two products, such as Sauce Labs Backpack and Sauce Labs Bike Light.
Verify item names, quantities, and prices against the product listing; calculate the total from the displayed subtotal and tax rather than hard-coding tax.
ID / Priority	Scenario	Expected result
CART-01 / P0	Add one product from the inventory page and open the cart.	Cart badge shows 1; the cart contains the selected item with quantity 1 and the correct price.
CART-02 / P0	Add two different products and open the cart.	Badge shows 2; both selected products appear once with correct details.
CART-03 / P1	Add a product from its details page.	The item appears in the cart and the badge updates.
CART-04 / P1	Add a product, then remove it from the inventory page or cart.	The item disappears and the badge count updates; the remaining cart contents are correct.
CART-05 / P1	Try adding the same product again.	Confirm the UI prevents duplicate addition or otherwise reflects its intended quantity behavior consistently.
CHECKOUT-01 / P0	Proceed from a populated cart to checkout and submit with required fields blank.	Required-field validation is shown; checkout does not proceed and cart contents remain intact.
CHECKOUT-02 / P0	Enter valid first name, last name, and postal code; continue.	Checkout overview displays the correct products, quantities, prices, and subtotal.
CHECKOUT-03 / P0	Verify the overview’s price summary.	Tax and total are displayed; total equals subtotal plus tax.
CHECKOUT-04 / P0	Finish the order.	A successful order confirmation is shown and the order flow reaches its completion state.
CHECKOUT-05 / P1	Return from checkout overview to the cart, then continue again.	Cart contents are preserved and the user can resume checkout.
CHECKOUT-06 / P1	Cancel checkout and return to shopping.	The user returns to the expected page without losing the cart contents.
CART-06 / P2	Open the cart with no products.	Empty-cart behavior is consistent; confirm whether checkout should be available or blocked as a product rule.