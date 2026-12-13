Feature: Wikipedia Search
  As a user, I want to search for a keyword on Wikipedia and land on the matching article.

  Scenario: Search for a keyword
    Given I open the Wikipedia page
    When I type "honda civic type R" into the search box
    And I submit the search
    Then I should land on the "Honda Civic Type R" article
