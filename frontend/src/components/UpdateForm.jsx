import { useState } from "react";
import { api } from "../data/api";

const DEPARTMENTS = [
  "Computer Science", "Software Engineering",
  "Data Science", "Electrical Engineering", "Business Administration",
];

export default function UpdateForm({ showToast }) {
  const [searchID,  setSearchID]  = useState("");
  const [found,     setFound]     = useState(null);
  const [form,      setForm]      = useState({});
  const [errors,    setErrors]    = useState({});
  const [searching, setSearching] = useState(false);
  const [saving,    setSaving]    = useState(false);
  const [success,   setSuccess]   = useState(false);

  const onChange = (key) => (e) => {
    setForm(prev => ({ ...prev, [key]: e.target.value }));
    setErrors(prev => ({ ...prev, [key]: undefined }));
  };

  const handleSearch = async () => {
    if (!searchID.trim()) return;
    setSearching(true);
    setFound(null);
    setSuccess(false);
    setErrors({});
    try {
      const student = await api.getOne(searchID.trim().toUpperCase());
      setFound(student);
      setForm({ ...student });
    } catch (err) {
      setErrors({ search: err.message });
    } finally {
      setSearching(false);
    }
  };

  const handleUpdate = async () => {
    const e = {};
    if (!form.FirstName?.trim())  e.FirstName = "Required";
    if (!form.LastName?.trim())   e.LastName  = "Required";
    if (!form.Email?.trim() || !/\S+@\S+\.\S+/.test(form.Email))
                                  e.Email     = "Valid email required";
    const cgpa = parseFloat(form.CGPA);
    if (isNaN(cgpa) || cgpa < 0 || cgpa > 4)
                                  e.CGPA      = "Must be 0.00 – 4.00";
    if (Object.keys(e).length) { setErrors(e); return; }

    setSaving(true);
    try {
      await api.update(found.StudentID, {
        ...form,
        CGPA:           parseFloat(form.CGPA),
        EnrollmentYear: parseInt(form.EnrollmentYear),
      });
      showToast(`Record ${found.StudentID} updated successfully.`);
      setSuccess(true);
    } catch (err) {
      showToast(err.message, "error");
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="panel">
      <div className="panel-header">
        <h2 className="panel-title">Update Existing Record</h2>
        <p className="panel-sub">
          <code>UPDATE Students SET … WHERE StudentID = ?</code>
          <span className="live-badge">Live DB</span>
        </p>
      </div>

      <div className="search-bar">
        <input
          className="field-input"
          placeholder="Enter Student ID  (e.g. S001)"
          value={searchID}
          onChange={e => { setSearchID(e.target.value); setErrors({}); }}
          onKeyDown={e => e.key === "Enter" && handleSearch()}
        />
        <button className="btn-secondary" onClick={handleSearch} disabled={searching}>
          {searching ? "Searching…" : "Search"}
        </button>
      </div>
      {errors.search && (
        <p className="error-msg" style={{ marginBottom: "1rem" }}>{errors.search}</p>
      )}

      {found && (
        <>
          <div className="pk-notice pk-warning">
            <strong>Constraint:</strong> StudentID is the Primary Key and cannot be modified.
            All other fields are editable.
          </div>

          <div className="form-grid">

            <div className="field-group">
              <label className="field-label">
                Student ID
                <span className="pk-badge">Primary Key — Immutable</span>
              </label>
              <input className="field-input field-locked" value={form.StudentID || ""} disabled />
            </div>

            <div className="field-group">
              <label className="field-label">First Name</label>
              <input
                className={`field-input ${errors.FirstName ? "field-error" : ""}`}
                value={form.FirstName || ""}
                onChange={onChange("FirstName")}
              />
              {errors.FirstName && <span className="error-msg">{errors.FirstName}</span>}
            </div>

            <div className="field-group">
              <label className="field-label">Last Name</label>
              <input
                className={`field-input ${errors.LastName ? "field-error" : ""}`}
                value={form.LastName || ""}
                onChange={onChange("LastName")}
              />
              {errors.LastName && <span className="error-msg">{errors.LastName}</span>}
            </div>

            <div className="field-group">
              <label className="field-label">Date of Birth</label>
              <input
                type="date"
                className="field-input"
                value={form.DateOfBirth ? form.DateOfBirth.split("T")[0] : ""}
                onChange={onChange("DateOfBirth")}
              />
            </div>

            <div className="field-group">
              <label className="field-label">Gender</label>
              <select
                className="field-input"
                value={form.Gender || ""}
                onChange={onChange("Gender")}
              >
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="field-group">
              <label className="field-label">Email</label>
              <input
                type="email"
                className={`field-input ${errors.Email ? "field-error" : ""}`}
                value={form.Email || ""}
                onChange={onChange("Email")}
              />
              {errors.Email && <span className="error-msg">{errors.Email}</span>}
            </div>

            <div className="field-group">
              <label className="field-label">Phone Number</label>
              <input
                className="field-input"
                value={form.PhoneNumber || ""}
                onChange={onChange("PhoneNumber")}
              />
            </div>

            <div className="field-group">
              <label className="field-label">Department</label>
              <select
                className="field-input"
                value={form.Department || ""}
                onChange={onChange("Department")}
              >
                {DEPARTMENTS.map(d => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>

            <div className="field-group">
              <label className="field-label">Enrollment Year</label>
              <input
                type="number"
                className="field-input"
                value={form.EnrollmentYear || ""}
                onChange={onChange("EnrollmentYear")}
              />
            </div>

            <div className="field-group">
              <label className="field-label">CGPA (0 – 4)</label>
              <input
                type="number"
                step="0.01"
                min="0"
                max="4"
                className={`field-input ${errors.CGPA ? "field-error" : ""}`}
                value={form.CGPA || ""}
                onChange={onChange("CGPA")}
              />
              {errors.CGPA && <span className="error-msg">{errors.CGPA}</span>}
            </div>

            <div className="field-group">
              <label className="field-label">Status</label>
              <select
                className="field-input"
                value={form.Status || ""}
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
                value={form.Address || ""}
                onChange={onChange("Address")}
              />
            </div>

          </div>

          {success && (
            <div className="success-banner">Record updated successfully in the database.</div>
          )}

          <button className="btn-primary" onClick={handleUpdate} disabled={saving}>
            {saving ? "Saving…" : "Save Changes"}
          </button>
        </>
      )}
    </section>
  );
}
