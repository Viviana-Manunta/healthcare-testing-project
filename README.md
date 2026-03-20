# Healthcare QA Testing Project

## Overview

This project simulates a real-world QA process for a Healthcare Patient Management System.
It demonstrates both manual testing and test automation, covering UI, API, and data validation scenarios.
The goal is to showcase a complete QA workflow as performed in a professional environment.

## Scope

The following features are tested:

* Patient Registration (form validation)
* User Login (authentication flow)
* API-based Patient Data
* UI displaying data retrieved from API

## Testing Activities

### Manual Testing

* Test plan creation
* Test case design (positive and negative scenarios)
* Functional testing (registration, login)
* Bug reporting

### API Testing

* GET /users → retrieve patient list
* POST /users → create new patient
* Validation of:
    - Status code
    - Response structure
    - Data integrity
* executed using:
    - postman
    - cypress (cy.request())

### Database Testing

* SQL queries for data validation (simulated)
* Verification of correct data handling

## Automation (Cypress)

Automated test scenarios will include:

* Authentication
    - login with valid credentials
    - login with invalid credentials
    - missing username/password validation

* Registration
    - successful patient registration (simulated)
    - missing required fields
    - invalid email format validation

* UI + API Integretion
    - verify UI displays patient data retrieved from API

## Tools & Technologies

* Cypress (E2E and API testing)
* Postman (API testing)
* SQL (data validation)
* JavaScript
* GitHub

## Project Structure

/healthcare-qa-project
│── test-plan/
│── test-cases/
│── api-tests/
│── database-validation/
│── bug-reports/
│── Cypress

## How to Run the Project

Install dependencies:

* npm install
* Open Cypress:
* npx cypress open

Run tests:

* E2E tests via Cypress UI
* API tests via Cypress or Postman

## Key Skills Demonstrated

Manual Testing & Test Design
- API Testing (Postman + Cypress)
- UI Automation (Cypress)
- End-to-End Testing
- Data Validation (SQL concepts)
- Debugging real-world UI issues (e.g., dropdown overlays, JS errors)
- Writing maintainable and scalable test code

## Goal

This project is part of my journey to transition from **Manual QA to Automation QA Engineer**, focusing on building real-world testing skills.

