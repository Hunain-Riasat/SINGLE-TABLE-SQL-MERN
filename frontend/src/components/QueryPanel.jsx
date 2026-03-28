import { useState, useEffect } from "react";
import { api } from "../data/api";

const QUERIES = [
  {
    id: "q1",
    label: "Full Attribute Query — all columns, all rows",
    sql: "SELECT * FROM Students;",
    desc: "Retrieves every column and every row from the Students table.",
  },
  {
    id: "q2",
    label: "Partial Attribute Query — selected columns only",
    sql: "SELECT StudentID, FirstName, LastName, Department, CGPA FROM Students;",
    desc: "Projects only five columns: ID, name, department and CGPA.",
  },
  {
    id: "q3",
    label: "Filter by Department — WHERE clause",
    sql: "SELECT * FROM Students WHERE Department = '{dept}';",
    desc: "Filters records to a specific department using a WHERE condition.",
    hasDeptFilter: true,
  },
  {
    id: "q4",
    label: "Filter by Enrollment Status — WHERE clause",
    sql: "SELECT * FROM Students WHERE Status = '{status}';",
    desc: "Filters records by current enrollment status.",
    hasStatusFilter: true,
  },
  {
    id: "q5",
    label: "Sort by CGPA — ORDER BY descending",
    sql: "SELECT * FROM Students ORDER BY CGPA DESC;",
    desc: "Returns all records ranked from highest to lowest CGPA.",
  },
  {
    id: "q6",
    label: "Sort by Last Name — ORDER BY ascending",
    sql: "SELECT StudentID, FirstName, LastName, Email\nFROM Students ORDER BY LastName ASC;",
    desc: "Retrieves ID, names and email sorted alphabetically by last name.",
  },
  {
    id: "aq1",
    label: "Active Computer Science students with CGPA ≥ 3.0",
    sql: "SELECT StudentID, FirstName, LastName, CGPA\nFROM Students\nWHERE Department = 'Computer Science'\n  AND Status = 'Active' AND CGPA >= 3.00\nORDER BY CGPA DESC;",
    desc: "Combines department, status and CGPA filters with a sort.",
  },
  {
    id: "aq2",
    label: "Students enrolled in 2022 or later",
    sql: "SELECT StudentID, FirstName, LastName, EnrollmentYear, Department\nFROM Students WHERE EnrollmentYear >= 2022\nORDER BY EnrollmentYear ASC, LastName ASC;",
    desc: "Year-based filter with dual-column ORDER BY.",
  },
  {
    id: "aq3",
    label: "Female students — name and email only",
    sql: "SELECT FirstName, LastName, Email, Department\nFROM Students WHERE Gender = 'Female'\nORDER BY LastName ASC;",
    desc: "Gender filter with partial attribute selection.",
  },
  {
    id: "aq4",
    label: "Top 5 students by CGPA",
    sql: "SELECT TOP 5 StudentID,\n  FirstName + ' ' + LastName AS FullName,\n  Department, CGPA\nFROM Students ORDER BY CGPA DESC;",
    desc: "Uses TOP 5 to retrieve the highest academic achievers.",
  },
  {
    id: "aq5",
    label: "Non-active students — graduated, suspended or inactive",
    sql: "SELECT StudentID, FirstName, LastName, Status, CGPA\nFROM Students WHERE Status <> 'Active'\nORDER BY Status ASC, CGPA DESC;",
    desc: "Excludes active students; composite sort by status then CGPA.",
  },
  {
    id: "aq6",
    label: "At-risk students with CGPA below 2.5",
    sql: "SELECT StudentID, FirstName, LastName, Department, CGPA, Status\nFROM Students WHERE CGPA < 2.50 ORDER BY CGPA ASC;",
    desc: "Identifies students below the academic threshold, sorted ascending.",
  },
  {
    id: "aq7",
    label: "Department summary — COUNT, AVG, MAX, MIN CGPA",
    sql: "SELECT Department, COUNT(*) AS TotalStudents,\n  AVG(CGPA) AS AvgCGPA, MAX(CGPA) AS HighestCGPA,\n  MIN(CGPA) AS LowestCGPA\nFROM Students GROUP BY Department ORDER BY AvgCGPA DESC;",
    desc: "Aggregate query using GROUP BY with four aggregate functions.",
  },
];

const DEPARTMENTS = ["Computer Science","Software Engineering","Data Science","Electrical Engineering","Business Administration"];
const STATUSES    = ["Active","Inactive","Graduated","Suspended"];

const statusClass = { Active: "badge-active", Inactive: "badge-inactive", Graduated: "badge-graduated", Suspended: "badge-suspended" };
const cgpaClass   = (v) => +v >= 3.5 ? "cgpa-high" : +v >= 2.5 ? "cgpa-mid" : "cgpa-low";

export default function QueryPanel({ showToast }) {
  const [selected, setSelected] = useState("q1");
  const [dept,     setDept]     = useState("");
  const [status,   setStatus]   = useState("");
  const [rows,     setRows]     = useState([]);
  const [cols,     setCols]     = useState([]);
  const [loading,  setLoading]  = useState(false);
  const [ran,      setRan]      = useState(false);

  const qDef = QUERIES.find((q) => q.id === selected);

  const runQuery = async () => {
    setLoading(true);
    setRan(false);
    try {
      const params = {};
      if (qDef.hasDeptFilter   && dept)   params.dept   = dept;
      if (qDef.hasStatusFilter && status) params.status = status;
      const data = await api.runQuery(selected, params);
      const r = data.rows || [];
      setRows(r);
      setCols(r.length ? Object.keys(r[0]) : []);
      setRan(true);
    } catch (err) {
      showToast(err.message, "error");
    } finally {
      setLoading(false);
    }
  };

  // auto-run on first load
  useEffect(() => { runQuery(); }, []); // eslint-disable-line

  const sqlDisplay = qDef?.sql
    .replace("{dept}",   dept   || "…")
    .replace("{status}", status || "…");

  const handleChange = (newId) => {
    setSelected(newId);
    setDept("");
    setStatus("");
    setRows([]);
    setCols([]);
    setRan(false);
  };

  return (
    <section className="panel">
      <div className="panel-header">
        <h2 className="panel-title">Query &amp; Report</h2>
        <p className="panel-sub">
          Select a query — results are fetched live from SQL Server.
          <span className="live-badge">Live DB</span>
        </p>
      </div>

      {/* Controls row */}
      <div className="query-controls">
        <div className="field-group" style={{ flex: 2 }}>
          <label className="field-label">Select Query</label>
          <select className="field-input" value={selected} onChange={(e) => handleChange(e.target.value)}>
            {QUERIES.map((q) => (
              <option key={q.id} value={q.id}> {q.label}</option>
            ))}
          </select>
        </div>

        {qDef?.hasDeptFilter && (
          <div className="field-group" style={{ flex: 1 }}>
            <label className="field-label">Department (WHERE)</label>
            <select className="field-input" value={dept} onChange={(e) => setDept(e.target.value)}>
              <option value="">All Departments</option>
              {DEPARTMENTS.map((d) => <option key={d} value={d}>{d}</option>)}
            </select>
          </div>
        )}

        {qDef?.hasStatusFilter && (
          <div className="field-group" style={{ flex: 1 }}>
            <label className="field-label">Status (WHERE)</label>
            <select className="field-input" value={status} onChange={(e) => setStatus(e.target.value)}>
              <option value="">All Statuses</option>
              {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
        )}

        <div className="field-group" style={{ alignSelf: "flex-end" }}>
          <button className="btn-primary" onClick={runQuery} disabled={loading}>
            {loading ? "Running…" : "Run Query"}
          </button>
        </div>
      </div>

      {/* SQL display */}
      <div className="sql-box">
        <div className="sql-label">SQL Statement</div>
        <pre className="sql-code">{sqlDisplay}</pre>
      </div>

      {/* Result meta */}
      {ran && (
        <div className="result-meta">
          <span className="result-desc">{qDef?.desc}</span>
          <span className="result-count">
            {rows.length} row{rows.length !== 1 ? "s" : ""} returned
          </span>
        </div>
      )}

      {/* Table */}
      {loading && (
        <div className="loading-row">
          <div className="spinner" />
          <span>Querying database…</span>
        </div>
      )}

      {!loading && ran && (
        <div className="table-wrapper">
          {rows.length === 0 ? (
            <div className="no-results">No records match the current filter criteria.</div>
          ) : (
            <table className="data-table">
              <thead>
                <tr>{cols.map((c) => <th key={c}>{c}</th>)}</tr>
              </thead>
              <tbody>
                {rows.map((row, i) => (
                  <tr key={i}>
                    {cols.map((c) => {
                      const val = row[c];
                      if (c === "Status") return (
                        <td key={c}><span className={`badge ${statusClass[val] || ""}`}>{val}</span></td>
                      );
                      if (["CGPA","AvgCGPA","HighestCGPA","LowestCGPA"].includes(c)) return (
                        <td key={c}><span className={`cgpa-val ${cgpaClass(val)}`}>{val}</span></td>
                      );
                      if (c === "DateOfBirth" && val) return (
                        <td key={c}>{new Date(val).toLocaleDateString("en-PK")}</td>
                      );
                      return <td key={c}>{String(val ?? "")}</td>;
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </section>
  );
}
