# Patient Management Test Cases

## TC-01 Register patient with valid data

Steps
1. Navigate to the patient registration page
2. Enter valid patient information in all required fields
3. Click the "Submit" button

Expected Result
Patient is successfully registered and redirected to the next page or confirmation state.

## TC-02 Register patient with missing required field

Steps
1. Open the patient registration form
2. Leave "Last Name" field empty
3. Click the "Submit" button

Expected Result
Validation error message is displayed and form submission is prevented.

## TC-03 Register patient with invalid email

Steps
1. Open the patient registration form
2. Enter an invalid email format (e.g. "testemail")
3. Click the "Submit" button

Expected Result
Email validation error is displayed and form submission is prevented.

## TC-04 Login with valid credentials

Steps
1. Navigate to the login page
2. Enter valid username and password
3. Click the "Login" button

Expected Result
User is successfully logged in and redirected to the dashboard.

## TC-05 Login with incorrect password

Steps
1. Navigate to the login page
2. Enter valid username
3. Enter incorrect password
4. Click the "Login" button

Expected Result
Error message is displayed indicating invalid credentials.

## TC-06 Login with missing email

Steps
1. Navigate to the login page
2. Leave email field empty
3. Enter valid password
4. Click the "Login" button

Expected Result
Validation error message is displayed for the email field.

## TC-07 Login with missing password

Steps
1. Navigate to the login page
2. Enter valid username/email
3. Leave password field empty
4. Click the "Login" button

Expected Result
Validation error message is displayed for the password field.