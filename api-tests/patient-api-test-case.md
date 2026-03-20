# API Test Cases

API Base URL:
https://jsonplaceholder.typicode.com

This API is used to simulate patient data (mock service, no data persistence).

## TC-API-01 Get patient list

Endpoint  
GET /users  

Expected Result  
- Status code 200  
- Response body is an array  
- Each object contains patient data (e.g. name, email)  

Execution  
Test executed using Postman/Cypress

Result  
Passed

## TC-API-02 Create patient

Endpoint
POST /users

Request Body  
{
  "name": "Laura Rossi"
}

Expected Result  
- Status code 201  
- Response body contains the created patient data  
- Response includes "name" field with value "Laura Rossi"  

Notes  
Data is not persisted due to mock API  

Execution  
Test executed using Postman / Cypress  

Result  
Passed  