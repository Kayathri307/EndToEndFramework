Feature: Login
Scenario: Successful Login
//Scenario Outline: Scenario Outline name
Given User launches OrganCrm application
When User login with "validLogin"
Then User should see result for "validLogin"

Scenario: Invalid Login

Given User launches OrganCrm application
When User login with "invalidLogin"
Then User should see result for "invalidLogin"


Scenario: Empty Username

Given User launches OrganCrm application
When User login with "emptyUsername"
Then User should see result for "emptyUsername"


Scenario: Empty Password

Given User launches OrganCrm application
When User login with "emptyPassword"
Then User should see result for "emptyPassword"


Scenario: Empty Credentials

Given User launches OrganCrm application
When User login with "emptyCredentials"
Then User should see result for "emptyCredentials"