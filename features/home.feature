@home
Feature: home page

  Background:
    Given I am on the login page
    When the user logs in as the standard user
    Then the user should be redirected to the inventory page

  Scenario: open the hamburger menu and verify all the items are visible
    When the user taps the hamburger menu button
    Then all the items in the hamburger menu should be visible
