@login
Feature: Login Functionality

  Scenario: Successful login with valid credentials
    Given I am on the login page
    When the user logs in as the standard user
    Then the user should be redirected to the inventory page

  Scenario: Unsuccessful login with invalid credentials
    Given I am on the login page
    When the user logs in with username "randomuser" and password "wrong_password"
    Then an error message should be displayed

    