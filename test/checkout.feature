Feature: Checkout
  As a customer, I want to add a product to the cart and complete the checkout
  so that I can purchase an item from the store.

  Scenario: Complete checkout with a single product
    Given I log in as a standard user
    When I add "Sauce Labs Backpack" to the cart
    And I open the cart
    And I proceed to checkout
    And I fill in the checkout information with "John", "Doe" and "12345"
    And I finish the checkout
    Then the order should be confirmed
