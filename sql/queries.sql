-- ============================================================
--  DBMS Lab Assignment 1 — Required SQL Queries Reference
--  These are the queries your React frontend will simulate.
-- ============================================================

USE StudentDB;
GO

-- ─────────────────────────────────────────────────────────────
--  Q1.  FULL ATTRIBUTE QUERY — SELECT *
-- ─────────────────────────────────────────────────────────────
SELECT * FROM Students;


-- ─────────────────────────────────────────────────────────────
--  Q2.  PARTIAL ATTRIBUTE QUERY — Selected columns only
-- ─────────────────────────────────────────────────────────────
SELECT StudentID, FirstName, LastName, Department, CGPA
FROM Students;


-- ─────────────────────────────────────────────────────────────
--  Q3.  FILTERING WITH WHERE — By Department
-- ─────────────────────────────────────────────────────────────
SELECT * FROM Students
WHERE Department = 'Computer Science';


-- ─────────────────────────────────────────────────────────────
--  Q4.  FILTERING WITH WHERE — By Status
-- ─────────────────────────────────────────────────────────────
SELECT * FROM Students
WHERE Status = 'Active';


-- ─────────────────────────────────────────────────────────────
--  Q5.  SORTING WITH ORDER BY — CGPA Descending
-- ─────────────────────────────────────────────────────────────
SELECT * FROM Students
ORDER BY CGPA DESC;


-- ─────────────────────────────────────────────────────────────
--  Q6.  SORTING WITH ORDER BY — Last Name Ascending
-- ─────────────────────────────────────────────────────────────
SELECT StudentID, FirstName, LastName, Email
FROM Students
ORDER BY LastName ASC;


-- ─────────────────────────────────────────────────────────────
--  ADDITIONAL QUERIES (5–7)
-- ─────────────────────────────────────────────────────────────

-- AQ1.  Active CS students with CGPA >= 3.0, sorted by CGPA DESC
SELECT StudentID, FirstName, LastName, CGPA
FROM Students
WHERE Department = 'Computer Science'
  AND Status = 'Active'
  AND CGPA >= 3.00
ORDER BY CGPA DESC;

-- AQ2.  Students enrolled in 2022 or later
SELECT StudentID, FirstName, LastName, EnrollmentYear, Department
FROM Students
WHERE EnrollmentYear >= 2022
ORDER BY EnrollmentYear ASC, LastName ASC;

-- AQ3.  Female students, names and emails only
SELECT FirstName, LastName, Email, Department
FROM Students
WHERE Gender = 'Female'
ORDER BY LastName ASC;

-- AQ4.  Top 5 students by CGPA (partial attributes)
SELECT TOP 5 StudentID,
       FirstName + ' ' + LastName AS FullName,
       Department,
       CGPA
FROM Students
ORDER BY CGPA DESC;

-- AQ5.  Students not currently Active (Graduated / Suspended / Inactive)
SELECT StudentID, FirstName, LastName, Status, CGPA
FROM Students
WHERE Status <> 'Active'
ORDER BY Status ASC, CGPA DESC;

-- AQ6.  Students with CGPA below 2.5 (at-risk)
SELECT StudentID, FirstName, LastName, Department, CGPA, Status
FROM Students
WHERE CGPA < 2.50
ORDER BY CGPA ASC;

-- AQ7.  Department-wise summary — count and average CGPA
SELECT Department,
       COUNT(*)          AS TotalStudents,
       AVG(CGPA)         AS AvgCGPA,
       MAX(CGPA)         AS HighestCGPA,
       MIN(CGPA)         AS LowestCGPA
FROM Students
GROUP BY Department
ORDER BY AvgCGPA DESC;


-- ─────────────────────────────────────────────────────────────
--  INSERT — Add a new student
-- ─────────────────────────────────────────────────────────────
INSERT INTO Students
  (StudentID, FirstName, LastName, DateOfBirth, Gender,
   Email, PhoneNumber, Department, EnrollmentYear, CGPA, Status, Address)
VALUES
  ('S013','Ahmad','Nawaz','2003-08-21','Male',
   'ahmad.nawaz@uni.edu','03001234999','Computer Science',2023,3.50,'Active','Block 7, Faisalabad');


-- ─────────────────────────────────────────────────────────────
--  UPDATE — Modify any attribute EXCEPT the Primary Key
-- ─────────────────────────────────────────────────────────────
UPDATE Students
SET CGPA       = 3.70,
    Status     = 'Active',
    PhoneNumber= '03009999999'
WHERE StudentID = 'S013';


-- ─────────────────────────────────────────────────────────────
--  DELETE — Remove a record (optional, for future assignments)
-- ─────────────────────────────────────────────────────────────
-- DELETE FROM Students WHERE StudentID = 'S013';
