import React from "react";

export default function ScoreModal({ form, handleChange, handleSubmit, loading, editingId, students, subjects, grades, classes }) {
  return (
    <div className="modal fade" id="scoreModal" tabIndex="-1" aria-labelledby="scoreModalLabel" aria-hidden="true">
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">{editingId ? "Edit Score" : "Add Score"}</h5>
            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>
          <div className="modal-body">
            <form>
              {/* Student Dropdown */}
              <div className="mb-2">
                <label htmlFor="student" className="form-label">Student</label>
                <select
                  id="student"
                  className="form-select"
                  value={form.student}
                  onChange={handleChange}
                  disabled={loading}
                >
                  <option value="">Select Student</option>
                  {students.map((student) => (
                    <option key={student.id} value={student.id}>
                      {student.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Subject Dropdown */}
              <div className="mb-2">
                <div className="row">
                  <div className="col-md-6">
                    <label htmlFor="subject" className="form-label">Subject</label>
                      <select
                        id="subject"
                        className="form-select"
                        value={form.subject}
                        onChange={handleChange}
                        disabled={loading}
                      >
                        <option value="">Select Subject</option>
                        {subjects.map((subject) => (
                          <option key={subject.id} value={subject.id}>
                            {subject.subjectname}
                          </option>
                        ))}
                      </select>
                  </div>
                  <div className="col-md-6">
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
                </div>
              </div>

              {/* Class Dropdown */}
              <div className="mb-2">
                <div className="row">
                  <div className="col-md-6">
                    <label htmlFor="clas" className="form-label">Class</label>
                      <select
                        id="clas"
                        className="form-select"
                        value={form.clas}
                        onChange={handleChange}
                        disabled={loading}
                      >
                        <option value="">Select Class</option>
                        {classes.map((c) => (
                          <option key={c.id} value={c.id}>
                            {c.clas}
                          </option>
                        ))}
                      </select>
                  </div>
                  <div className="col-md-6">
                    <label htmlFor="marks" className="form-label">Marks</label>
                    <input
                      type="number"
                      className="form-control"
                      id="marks"
                      value={form.marks}
                      onChange={handleChange}
                      disabled={loading}
                    />
                  </div>
                </div>
              </div>

              <div className='col-md-12'>
                <label htmlFor="term" className="form-label">Term</label>
                <select
                    id="term"
                    className="form-select"
                    value={form.term}
                    onChange={handleChange}
                    disabled={loading}
                >
                    <option value="">Select Term</option>
                    <option value="Term 1">Term 1</option>
                    <option value="Term 2">Term 2</option>
                    <option value="Term 3">Term 3</option>
                </select>
              </div>

              <div className="mb-2">
                <label htmlFor="remarks" className="form-label">Remarks</label>
                <textarea
                  type="number"
                  className="form-control"
                  id="remarks"
                  value={form.remarks}
                  onChange={handleChange}
                  disabled={loading}
                />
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
