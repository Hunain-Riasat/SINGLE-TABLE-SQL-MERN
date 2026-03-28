const express = require("express");
const router  = express.Router();
const { getPool, sql } = require("../db");

// ─── helper ──────────────────────────────────────────────────
const handle = (fn) => async (req, res) => {
  try {
    await fn(req, res);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

// ════════════════════════════════════════════════════════════
//  GET /api/students/queries/:id
//  Run one of the pre-defined queries (Q1–Q6, AQ1–AQ7)
// ════════════════════════════════════════════════════════════
router.get("/queries/:id", handle(async (req, res) => {
  const pool   = await getPool();
  const { id } = req.params;
  const { dept, status } = req.query;   // optional WHERE filters

  const queries = {
    q1:  `SELECT * FROM Students`,
    q2:  `SELECT StudentID, FirstName, LastName, Department, CGPA FROM Students`,
    q3:  `SELECT * FROM Students WHERE Department = @dept`,
    q4:  `SELECT * FROM Students WHERE Status = @status`,
    q5:  `SELECT * FROM Students ORDER BY CGPA DESC`,
    q6:  `SELECT StudentID, FirstName, LastName, Email FROM Students ORDER BY LastName ASC`,
    aq1: `SELECT StudentID, FirstName, LastName, CGPA FROM Students
          WHERE Department = 'Computer Science' AND Status = 'Active' AND CGPA >= 3.00
          ORDER BY CGPA DESC`,
    aq2: `SELECT StudentID, FirstName, LastName, EnrollmentYear, Department FROM Students
          WHERE EnrollmentYear >= 2022 ORDER BY EnrollmentYear ASC, LastName ASC`,
    aq3: `SELECT FirstName, LastName, Email, Department FROM Students
          WHERE Gender = 'Female' ORDER BY LastName ASC`,
    aq4: `SELECT TOP 5 StudentID, FirstName + ' ' + LastName AS FullName, Department, CGPA
          FROM Students ORDER BY CGPA DESC`,
    aq5: `SELECT StudentID, FirstName, LastName, Status, CGPA FROM Students
          WHERE Status <> 'Active' ORDER BY Status ASC, CGPA DESC`,
    aq6: `SELECT StudentID, FirstName, LastName, Department, CGPA, Status FROM Students
          WHERE CGPA < 2.50 ORDER BY CGPA ASC`,
    aq7: `SELECT Department,
                 COUNT(*)   AS TotalStudents,
                 CAST(AVG(CGPA) AS DECIMAL(4,2)) AS AvgCGPA,
                 MAX(CGPA)  AS HighestCGPA,
                 MIN(CGPA)  AS LowestCGPA
          FROM Students GROUP BY Department ORDER BY AvgCGPA DESC`,
  };

  const sqlStr = queries[id];
  if (!sqlStr) return res.status(404).json({ error: `Query "${id}" not found.` });

  const request = pool.request();
  if (id === "q3" && dept)    request.input("dept",   sql.VarChar, dept);
  if (id === "q4" && status)  request.input("status", sql.VarChar, status);

  const result = await request.query(sqlStr);
  res.json({ rows: result.recordset });
}));

// ════════════════════════════════════════════════════════════
//  GET /api/students   — fetch all (for Update search)
// ════════════════════════════════════════════════════════════
router.get("/", handle(async (req, res) => {
  const pool   = await getPool();
  const result = await pool.request().query("SELECT * FROM Students ORDER BY StudentID");
  res.json(result.recordset);
}));

// ════════════════════════════════════════════════════════════
//  GET /api/students/:id
// ════════════════════════════════════════════════════════════
router.get("/:id", handle(async (req, res) => {
  const pool   = await getPool();
  const result = await pool.request()
    .input("id", sql.VarChar, req.params.id)
    .query("SELECT * FROM Students WHERE StudentID = @id");
  if (!result.recordset.length) return res.status(404).json({ error: "Student not found." });
  res.json(result.recordset[0]);
}));

// ════════════════════════════════════════════════════════════
//  POST /api/students  — INSERT
// ════════════════════════════════════════════════════════════
router.post("/", handle(async (req, res) => {
  const pool = await getPool();
  const {
    StudentID, FirstName, LastName, DateOfBirth, Gender,
    Email, PhoneNumber, Department, EnrollmentYear, CGPA, Status, Address,
  } = req.body;

  await pool.request()
    .input("StudentID",     sql.VarChar,   StudentID)
    .input("FirstName",     sql.VarChar,   FirstName)
    .input("LastName",      sql.VarChar,   LastName)
    .input("DateOfBirth",   sql.Date,      DateOfBirth)
    .input("Gender",        sql.VarChar,   Gender)
    .input("Email",         sql.VarChar,   Email)
    .input("PhoneNumber",   sql.VarChar,   PhoneNumber || null)
    .input("Department",    sql.VarChar,   Department)
    .input("EnrollmentYear",sql.Int,       parseInt(EnrollmentYear))
    .input("CGPA",          sql.Decimal(3,2), parseFloat(CGPA))
    .input("Status",        sql.VarChar,   Status)
    .input("Address",       sql.VarChar,   Address || null)
    .query(`INSERT INTO Students
      (StudentID,FirstName,LastName,DateOfBirth,Gender,Email,PhoneNumber,
       Department,EnrollmentYear,CGPA,Status,Address)
      VALUES
      (@StudentID,@FirstName,@LastName,@DateOfBirth,@Gender,@Email,@PhoneNumber,
       @Department,@EnrollmentYear,@CGPA,@Status,@Address)`);

  res.status(201).json({ message: "Record inserted successfully." });
}));

// ════════════════════════════════════════════════════════════
//  PUT /api/students/:id  — UPDATE (PK never changes)
// ════════════════════════════════════════════════════════════
router.put("/:id", handle(async (req, res) => {
  const pool = await getPool();
  const {
    FirstName, LastName, DateOfBirth, Gender, Email,
    PhoneNumber, Department, EnrollmentYear, CGPA, Status, Address,
  } = req.body;

  const result = await pool.request()
    .input("id",            sql.VarChar,   req.params.id)
    .input("FirstName",     sql.VarChar,   FirstName)
    .input("LastName",      sql.VarChar,   LastName)
    .input("DateOfBirth",   sql.Date,      DateOfBirth)
    .input("Gender",        sql.VarChar,   Gender)
    .input("Email",         sql.VarChar,   Email)
    .input("PhoneNumber",   sql.VarChar,   PhoneNumber || null)
    .input("Department",    sql.VarChar,   Department)
    .input("EnrollmentYear",sql.Int,       parseInt(EnrollmentYear))
    .input("CGPA",          sql.Decimal(3,2), parseFloat(CGPA))
    .input("Status",        sql.VarChar,   Status)
    .input("Address",       sql.VarChar,   Address || null)
    .query(`UPDATE Students SET
      FirstName=@FirstName, LastName=@LastName, DateOfBirth=@DateOfBirth,
      Gender=@Gender, Email=@Email, PhoneNumber=@PhoneNumber,
      Department=@Department, EnrollmentYear=@EnrollmentYear,
      CGPA=@CGPA, Status=@Status, Address=@Address
      WHERE StudentID=@id`);

  if (result.rowsAffected[0] === 0)
    return res.status(404).json({ error: "Student not found." });

  res.json({ message: "Record updated successfully." });
}));

module.exports = router;
