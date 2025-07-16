// src/pages/Subjects/SubjectModal.jsx
export default function SubjectModal({ form, onChange, onSubmit, loading, isEditing, teachers }) {
  return (
    <div className="modal fade" id="exampleModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title" id="exampleModalLabel">{isEditing ? 'Update Subject' : 'Add Subject'}</h5>
            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>
          <div className="modal-body">
            <form>
              <div className="mb-2">
                <label htmlFor="subjectname" className="form-label">Subject</label>
                <input
                  type="text"
                  className="form-control form-control-sm"
                  id="subjectname"
                  value={form.subjectname}
                  onChange={onChange}
                  disabled={loading}
                />
              </div>
              <div className="mb-2">
                <label htmlFor="teacher" className="form-label">Teacher</label>
                <select
                  className="form-select form-select-sm"
                  id="teacher"
                  value={form.teacher}
                  onChange={onChange}
                  disabled={loading}
                >
                  <option value="">Select Teacher</option>
                  {teachers.map((t) => (
                    <option key={t.id} value={t.username}>{t.username}</option>
                  ))}
                </select>
              </div>
            </form>
          </div>
          <div className="modal-footer">
            <button type="button" className="btn btn-sm btn-secondary" data-bs-dismiss="modal" id="closeModalBtn" disabled={loading}>Close</button>
            <button type="button" className="btn btn-sm btn-primary" onClick={onSubmit} disabled={loading}>
              {loading ? 'Submitting...' : isEditing ? 'Update' : 'Submit'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
