
# Healthcare Patient Management System – Test Plan

## Objective

Verify the functionality, reliability, and data validation of a simulated healthcare patient management system, with focus on user authentication and patient registration workflows.

## Scope

The following features are covered:

* Patient registration (form validation and data input)
* User login (authentication flow)
* Input validation (required fields, incorrect formats)
* Basic UI behavior during form submission

## Out of Scope

* Appointment scheduling
* Patient search functionality
* Performance and load testing

## Test Types

* Functional Testing
* Negative Testing (validation and error handling)
* End-to-End Testing (user flows: login & registration)
* UI Testing
* Database Validation (simulated via SQL queries)
* API Testing (simulated endpoints)

## Test Automation

Automation is implemented using **Cypress**, covering:

* Login (positive and negative scenarios)
* Registration form (valid and invalid inputs)
* UI interaction with dynamic components (e.g., select2 dropdown)
* Handling real-world UI issues (overlays)

## Tools & Technologies

* Cypress (E2E Automation)
* Postman (API Testing)
* SQL (Data validation)
* GitHub (Version control & portfolio)

## Risks

* Invalid patient data submission
* Missing required fields
* Incorrect email format
* UI inconsistencies (e.g., dropdown overlays)
* Third-party UI issues (e.g., JavaScript errors in demo environment)

## Entry Criteria

* Application under test is accessible
* Test environment is available

## Exit Criteria

* All critical test cases executed
* Major defects identified and documented
* Core user flows validated (login & registration)
