-- ============================================================
--  DBMS Lab Assignment 1 — Student Record Management System
--  Database: SQL Server / SQL Server Management Studio (SSMS)
--  Table: Students
-- ============================================================

-- Create and use the database
-- If hunaindb doesn't exist yet, create it:
-- CREATE DATABASE hunaindb;
-- GO

USE hunaindb;
GO

-- Create the Students table (1 relation, 10+ attributes, 1 PK)
CREATE TABLE Students (
    StudentID       VARCHAR(10)     NOT NULL,           -- Primary Key
    FirstName       VARCHAR(50)     NOT NULL,
    LastName        VARCHAR(50)     NOT NULL,
    DateOfBirth     DATE            NOT NULL,
    Gender          VARCHAR(10)     NOT NULL,
    Email           VARCHAR(100)    NOT NULL UNIQUE,
    PhoneNumber     VARCHAR(15),
    Department      VARCHAR(50)     NOT NULL,
    EnrollmentYear  INT             NOT NULL,
    CGPA            DECIMAL(3,2)    NOT NULL DEFAULT 0.00,
    Status          VARCHAR(20)     NOT NULL DEFAULT 'Active',
    Address         VARCHAR(200),

    CONSTRAINT PK_Students PRIMARY KEY (StudentID),
    CONSTRAINT CK_Gender   CHECK (Gender IN ('Male', 'Female', 'Other')),
    CONSTRAINT CK_CGPA     CHECK (CGPA BETWEEN 0.00 AND 4.00),
    CONSTRAINT CK_Status   CHECK (Status IN ('Active', 'Inactive', 'Graduated', 'Suspended')),
    CONSTRAINT CK_Year     CHECK (EnrollmentYear BETWEEN 2000 AND 2100)
);
GO

-- ============================================================
-- Sample Data — 12 records
-- ============================================================
INSERT INTO Students VALUES
('S001','Ali','Hassan','2002-03-15','Male','ali.hassan@uni.edu','03001234567','Computer Science',2022,3.85,'Active','House 12, Gulberg, Lahore'),
('S002','Fatima','Malik','2001-07-22','Female','fatima.malik@uni.edu','03121234567','Software Engineering',2021,3.60,'Active','Street 4, Model Town, Faisalabad'),
('S003','Usman','Khan','2003-01-10','Male','usman.khan@uni.edu','03211234567','Data Science',2023,2.90,'Active','Block B, DHA, Karachi'),
('S004','Ayesha','Raza','2000-11-05','Female','ayesha.raza@uni.edu','03311234567','Electrical Engineering',2020,3.20,'Graduated','Sector F-8, Islamabad'),
('S005','Bilal','Ahmed','2002-06-30','Male','bilal.ahmed@uni.edu','03411234567','Computer Science',2022,2.50,'Active','Cantt Area, Rawalpindi'),
('S006','Zara','Siddiqui','2001-04-18','Female','zara.siddiqui@uni.edu','03511234567','Business Administration',2021,3.75,'Active','Clifton, Karachi'),
('S007','Hassan','Ali','2003-09-25','Male','hassan.ali@uni.edu','03011111111','Computer Science',2023,3.10,'Active','Township, Lahore'),
('S008','Mariam','Tariq','2000-12-01','Female','mariam.tariq@uni.edu','03122222222','Software Engineering',2020,3.90,'Graduated','Johar Town, Lahore'),
('S009','Omar','Sheikh','2002-08-14','Male','omar.sheikh@uni.edu','03213333333','Data Science',2022,1.80,'Suspended','Saddar, Peshawar'),
('S010','Sana','Qureshi','2001-02-28','Female','sana.qureshi@uni.edu','03314444444','Electrical Engineering',2021,3.45,'Active','Bahria Town, Rawalpindi'),
('S011','Talha','Javed','2003-05-07','Male','talha.javed@uni.edu','03415555555','Business Administration',2023,2.70,'Inactive','Model Colony, Karachi'),
('S012','Nadia','Riaz','2000-10-19','Female','nadia.riaz@uni.edu','03516666666','Computer Science',2020,3.95,'Graduated','Garden Town, Lahore');
GO


SELECT * FROM Students;
