export default function SubjectModal({
  form,
  onChange,
  onSubmit,
  loading,
  isEditing,
  teachers,
  classes,
  grades
}) {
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
              {/* Subject Name */}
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

              {/* Teacher */}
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

              {/* Class */}
              <div className="mb-2">
                <label htmlFor="clas" className="form-label">Class</label>
                <select
                  className="form-select form-select-sm"
                  id="clas"
                  value={form.clas}
                  onChange={onChange}
                  disabled={loading}
                >
                  <option value="">Select Class</option>
                  {classes.map((c) => (
                    <option key={c.id} value={c.clas}>{c.clas}</option>
                  ))}
                </select>
              </div>

              {/* Grade */}
              <div className="mb-2">
                <label htmlFor="grade" className="form-label">Grade</label>
                <select
                  className="form-select form-select-sm"
                  id="grade"
                  value={form.grade}
                  onChange={onChange}
                  disabled={loading}
                >
                  <option value="">Select Grade</option>
                  {grades.map((g) => (
                    <option key={g.id} value={g.gradename}>{g.gradename}</option>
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
