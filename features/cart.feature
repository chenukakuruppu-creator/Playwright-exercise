Feature: Shopping cart

  Background:
    Given I am on the login page
    When the user logs in as the standard user
    Then the user should be redirected to the inventory page

  Scenario: Add a product to the cart from the home page
    When the user adds "Sauce Labs Backpack" to the cart
    Then the cart badge should be visible
    When the user opens the shopping cart
    Then "Sauce Labs Backpack" should be displayed in the cart

  Scenario: Remove a product from the cart
    When the user adds "Sauce Labs Backpack" to the cart
    And the user opens the shopping cart
    And the user removes "Sauce Labs Backpack" from the cart
    Then "Sauce Labs Backpack" should not be displayed in the cart