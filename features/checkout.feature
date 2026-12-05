@checkout
Feature: Checkout and place an order
  As a logged-in Sauce Demo customer
  I want to add products to my cart and check out
  So that I can place an order

  Background:
    Given I am on the login page
    When the user logs in as the standard user
    Then the user should be redirected to the inventory page

  Scenario: Place an order with multiple products
    When the user adds the following products to the cart:
      | product               |
      | Sauce Labs Backpack   |
      | Sauce Labs Bike Light |
    Then the cart badge should show "2"
    When the user opens the shopping cart
    Then the cart should contain the selected products with their listed prices
    When the user proceeds to checkout
    And the user enters first name "John", last name "Doe" and postal code "10115"
    And the user continues to the order overview
    Then the overview should list the selected products with their listed prices
    And the item total should equal the sum of the product prices
    And the order total should equal the item total plus tax
    When the user finishes the order
    Then the order confirmation "Thank you for your order!" should be displayed
    And the cart should be empty

  Scenario Outline: Checkout shows an error when customer information is missing
    When the user adds "Sauce Labs Backpack" to the cart
    And the user opens the shopping cart
    And the user proceeds to checkout
    And the user enters first name "<firstName>", last name "<lastName>" and postal code "<postalCode>"
    And the user continues to the order overview
    Then the checkout error "<error>" should be displayed

    Examples:
      | firstName | lastName | postalCode | error                          |
      |           | Doe      | 10115      | Error: First Name is required  |
      | John      |          | 10115      | Error: Last Name is required   |
      | John      | Doe      |            | Error: Postal Code is required |
