import React from "react";

export default function ClasModal({ form, handleChange, handleSubmit, loading, editingId, grades, teachers }) {
  return (
    <div className="modal fade" id="clasModal" tabIndex="-1" aria-labelledby="clasModalLabel" aria-hidden="true">
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">{editingId ? "Edit Class" : "Add Class"}</h5>
            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>
          <div className="modal-body">
            <form>
              <div className="mb-2">
                <label htmlFor="clas" className="form-label">Class</label>
                <input
                  type="text"
                  className="form-control"
                  id="clas"
                  value={form.clas}
                  onChange={handleChange}
                  disabled={loading}
                  required
                />
              </div>

              {/* Grade Dropdown */}
              <div className="mb-2">
                <label htmlFor="grade" className="form-label">Grade</label>
                <select
                  id="grade"
                  className="form-select"
                  value={form.grade}
                  onChange={handleChange}
                  disabled={loading}
                >
                  <option value="">Select Grade</option>
                  {grades.map((grade) => (
                    <option key={grade.id} value={grade.id}>
                      {grade.gradename}
                    </option>
                  ))}
                </select>
              </div>

              {/* Teacher Dropdown */}
              <div className="mb-2">
                <label htmlFor="classteacher" className="form-label">Class Teacher</label>
                <select
                  id="classteacher"
                  className="form-select"
                  value={form.classteacher}
                  onChange={handleChange}
                  disabled={loading}
                >
                  <option value="">Select Teacher</option>
                  {teachers.map((teacher) => (
                    <option key={teacher.id} value={teacher.username}>
                      {teacher.username}
                    </option>
                  ))}
                </select>
              </div>

            </form>
          </div>
          <div className="modal-footer">
            <button type="button" className="btn btn-sm btn-secondary" data-bs-dismiss="modal" id="closeModalBtn">
              Close
            </button>
            <button type="button" className="btn btn-sm btn-primary" onClick={handleSubmit} disabled={loading}>
              {loading ? "Submitting..." : editingId ? "Update" : "Submit"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
