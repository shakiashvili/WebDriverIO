
Feature: Epam Website Testing

  Scenario: Verify Main page title and heading text
    Given I open the "main" page
    Then The page title should contain "EPAM"
    And The main page heading should contain "Accelerating AI-Native Enterprise-Wide Transformation"

  Scenario: Verify about page is displayed
    Given I open the "about" page
    Then It should have "About" text on locator

  Scenario: Verify user could find vacancy on Career's Page
    Given I open the "careers" page
    Then The page title should contain "Careers"
    When I search for "QA"
    And I validate job results to contain "QA"

  Scenario: Verify Services page list items
    Given I open the "services" page
    Then Actual Services should match:
      | STRATEGY                |
      | ENGINEERING             |
      | CLOUD                   |
      | CYBERSECURITY           |
      | DATA & ANALYTICS        |
      | CX+                     |
      | ARTIFICIAL INTELLIGENCE |