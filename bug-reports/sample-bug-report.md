
# Bug Title: Patient registration blocked due to unselectable required country field

## Steps to Reproduce
1. Open patient registration form
2. Click on "Country*" dropdown
3. Observe that no selectable options are available
4. Select a country from "Select Country" dropdown
5. Complete the patient registration form
6. Click submit

## Expected Result
User should be able to select a valid country and complete patient registration successfully

## Actual Result
The required "Country*" field remains unselected and validation error appears:
"Please select an item in the list"

## Severity
High

## Priority
High