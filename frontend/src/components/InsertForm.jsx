import { useState } from "react";
import { api } from "../data/api";

const DEPARTMENTS = [
  "Computer Science", "Software Engineering",
  "Data Science", "Electrical Engineering", "Business Administration",
];

const EMPTY = {
  StudentID: "", FirstName: "", LastName: "",
  DateOfBirth: "", Gender: "", Email: "",
  PhoneNumber: "", Department: "", EnrollmentYear: "",
  CGPA: "", Status: "Active", Address: "",
};

export default function InsertForm({ showToast }) {
  const [form,    setForm]    = useState(EMPTY);
  const [errors,  setErrors]  = useState({});
  const [loading, setLoading] = useState(false);

  const onChange = (key) => (e) => {
    setForm(prev => ({ ...prev, [key]: e.target.value }));
    setErrors(prev => ({ ...prev, [key]: undefined }));
  };

  const validate = () => {
    const e = {};
    if (!form.StudentID.trim())    e.StudentID     = "Required";
    if (!form.FirstName.trim())    e.FirstName     = "Required";
    if (!form.LastName.trim())     e.LastName      = "Required";
    if (!form.DateOfBirth)         e.DateOfBirth   = "Required";
    if (!form.Gender)              e.Gender        = "Required";
    if (!form.Email.trim() || !/\S+@\S+\.\S+/.test(form.Email))
                                   e.Email         = "Valid email required";
    if (!form.Department)          e.Department    = "Required";
    if (!form.EnrollmentYear || isNaN(form.EnrollmentYear))
                                   e.EnrollmentYear = "Valid year required";
    const cgpa = parseFloat(form.CGPA);
    if (isNaN(cgpa) || cgpa < 0 || cgpa > 4)
                                   e.CGPA          = "Must be 0.00 – 4.00";
    return e;
  };

  const handleSubmit = async () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setLoading(true);
    try {
      await api.insert({
        ...form,
        CGPA:           parseFloat(form.CGPA),
        EnrollmentYear: parseInt(form.EnrollmentYear),
      });
      showToast(`Record inserted for ${form.FirstName} ${form.LastName}.`);
      setForm(EMPTY);
      setErrors({});
    } catch (err) {
      showToast(err.message, "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="panel">
      <div className="panel-header">
        <h2 className="panel-title">Insert New Record</h2>
        <p className="panel-sub">
          <code>INSERT INTO Students VALUES (…)</code>
          <span className="live-badge">Live DB</span>
        </p>
      </div>

      <div className="pk-notice">
        <strong>Primary Key:</strong> StudentID must be unique. Format: S001, S002 …
      </div>

      <div className="form-grid">

        <div className="field-group">
          <label className="field-label">Student ID</label>
          <input
            className={`field-input ${errors.StudentID ? "field-error" : ""}`}
            value={form.StudentID}
            onChange={onChange("StudentID")}
            placeholder="e.g. S013"
          />
          {errors.StudentID && <span className="error-msg">{errors.StudentID}</span>}
        </div>

        <div className="field-group">
          <label className="field-label">First Name</label>
          <input
            className={`field-input ${errors.FirstName ? "field-error" : ""}`}
            value={form.FirstName}
            onChange={onChange("FirstName")}
            placeholder="First Name"
          />
          {errors.FirstName && <span className="error-msg">{errors.FirstName}</span>}
        </div>

        <div className="field-group">
          <label className="field-label">Last Name</label>
          <input
            className={`field-input ${errors.LastName ? "field-error" : ""}`}
            value={form.LastName}
            onChange={onChange("LastName")}
            placeholder="Last Name"
          />
          {errors.LastName && <span className="error-msg">{errors.LastName}</span>}
        </div>

        <div className="field-group">
          <label className="field-label">Date of Birth</label>
          <input
            type="date"
            className={`field-input ${errors.DateOfBirth ? "field-error" : ""}`}
            value={form.DateOfBirth}
            onChange={onChange("DateOfBirth")}
          />
          {errors.DateOfBirth && <span className="error-msg">{errors.DateOfBirth}</span>}
        </div>

        <div className="field-group">
          <label className="field-label">Gender</label>
          <select
            className={`field-input ${errors.Gender ? "field-error" : ""}`}
            value={form.Gender}
            onChange={onChange("Gender")}
          >
            <option value="">Select…</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
          {errors.Gender && <span className="error-msg">{errors.Gender}</span>}
        </div>

        <div className="field-group">
          <label className="field-label">Email</label>
          <input
            type="email"
            className={`field-input ${errors.Email ? "field-error" : ""}`}
            value={form.Email}
            onChange={onChange("Email")}
            placeholder="email@example.com"
          />
          {errors.Email && <span className="error-msg">{errors.Email}</span>}
        </div>

        <div className="field-group">
          <label className="field-label">Phone Number</label>
          <input
            className="field-input"
            value={form.PhoneNumber}
            onChange={onChange("PhoneNumber")}
            placeholder="03001234567"
          />
        </div>

        <div className="field-group">
          <label className="field-label">Department</label>
          <select
            className={`field-input ${errors.Department ? "field-error" : ""}`}
            value={form.Department}
            onChange={onChange("Department")}
          >
            <option value="">Select…</option>
            {DEPARTMENTS.map(d => <option key={d} value={d}>{d}</option>)}
          </select>
          {errors.Department && <span className="error-msg">{errors.Department}</span>}
        </div>

        <div className="field-group">
          <label className="field-label">Enrollment Year</label>
          <input
            type="number"
            className={`field-input ${errors.EnrollmentYear ? "field-error" : ""}`}
            value={form.EnrollmentYear}
            onChange={onChange("EnrollmentYear")}
            placeholder="2024"
          />
          {errors.EnrollmentYear && <span className="error-msg">{errors.EnrollmentYear}</span>}
        </div>

        <div className="field-group">
          <label className="field-label">CGPA (0 – 4)</label>
          <input
            type="number"
            step="0.01"
            min="0"
            max="4"
            className={`field-input ${errors.CGPA ? "field-error" : ""}`}
            value={form.CGPA}
            onChange={onChange("CGPA")}
            placeholder="3.50"
          />
          {errors.CGPA && <span className="error-msg">{errors.CGPA}</span>}
        </div>

        <div className="field-group">
          <label className="field-label">Status</label>
          <select
            className="field-input"
            value={form.Status}
            onChange={onChange("Status")}
          >
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
            <option value="Graduated">Graduated</option>
            <option value="Suspended">Suspended</option>
          </select>
        </div>

        <div className="field-group">
          <label className="field-label">Address</label>
          <input
            className="field-input"
            value={form.Address}
            onChange={onChange("Address")}
            placeholder="Street, City"
          />
        </div>

      </div>

      <button className="btn-primary" onClick={handleSubmit} disabled={loading}>
        {loading ? "Inserting…" : "Insert Record"}
      </button>
    </section>
  );
}
