# Database Validation Queries

In a real healthcare system, QA testers often verify that the data submitted through the application is correctly stored in the database.

The following SQL queries simulate how a tester could validate patient data after registration.

## Verify patient record creation

```sql
SELECT *
FROM patients
WHERE email = 'test@example.com';
```
Expected Result: The patient record should exist in the database after successful registration.

## Check for duplicate patient emails
```sql
SELECT email, COUNT(*)
FROM patients
GROUP BY email
HAVING COUNT(*) > 1;
```
Expected Result: No duplicate patient emails should exist.

## Verify patient data integrity
```sql
SELECT first_name, last_name, date_of_birth
FROM patients
WHERE patient_id = 101;
```
Expected Result: Patient information should match the data submitted during registration.
