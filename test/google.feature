Feature: Google Search
  As a user, I want to type a keyword into the Google search box.

  Scenario: Type a search keyword
    Given I open the Google page
    When I type "honda civic type R" into the search box
    Then the search box should contain "honda civic type R"
