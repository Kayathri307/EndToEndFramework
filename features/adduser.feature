@smoke
Feature: Add User

Scenario: Admin adds a new user successfully

Given User is logged into OrangeHRM

When User navigates to Admin page

And User adds a new employee

Then Newly added employee should appear in user list