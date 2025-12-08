// src/pages/Teachers/TeacherModal.jsx
export default function TeacherModal({ form, onChange, onSubmit, loading, subbject, isEditing }) {
  return (
    <div className="modal fade" id="exampleModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title" id="exampleModalLabel">{isEditing ? 'Update Teacher' : 'Add Teacher'}</h5>
            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>
          <div className="modal-body">
            <form>
              <div className="mb-2">
                <label htmlFor="name" className="form-label">Name</label>
                <input
                  type="text"
                  className="form-control form-control-sm"
                  id="username"
                  value={form.username}
                  onChange={onChange}
                  disabled={loading}
                />
              </div>
              <div className="mb-2 row">
                <div className="col-md-6">
                  <label htmlFor="email" className="form-label">Email</label>
                  <input
                    type="email"
                    className="form-control form-control-sm"
                    id="email"
                    value={form.email}
                    onChange={onChange}
                    disabled={loading}
                  />
                </div>
                <div className="col-md-6">
                  <label htmlFor="password" className="form-label">Password</label>
                  <input
                    type="password"
                    className="form-control form-control-sm"
                    id="password"
                    value={form.password}
                    onChange={onChange}
                    disabled={loading}
                  />
                </div>
              </div>


              <div className="mb-2 row">
                <div className="col-md-6">
                  <label htmlFor="designation" className="form-label">Designation</label>
                  <select
                      id="designation"
                      className="form-select form-select-sm"
                      value={form.designation}
                      onChange={onChange}
                      disabled={loading}
                  >
                      <option value="">-- Select Role --</option>
                      <option value="Head Teacher">Head Teacher</option>
                      <option value="Deputy Head">Deputy Head</option>
                      <option value="Class Teacher">Class Teacher</option>
                      <option value="Subject Teacher">Subject Teacher</option>
                      <option value="Discipline Master">Discipline Master</option>
                      <option value="Academic Dean">Academic Dean</option>
                      <option value="Games Master">Games Master</option>
                      <option value="Counselor">Counselor</option>
                      <option value="Finance">Finance</option>
                  </select>
                </div>

                <div className="col-md-6">
                  <label htmlFor="subject" className="form-label">Subject</label>
                  <select
                    id="subject"
                    className="form-select form-select-sm"
                    value={form.subbject}
                    onChange={onChange}
                    disabled={loading}
                    >
                      <option value="">Select Subject</option>
                      {subbject.map((subb) => (
                        <option key={subb.id} value={subb.id}>
                          {subb.subjectname}
                        </option>
                      ))}
                  </select>
                </div>

                <div className="col-md">
                  <label htmlFor="phone" className="form-label">Phone</label>
                  <input
                    type="number"
                    className="form-control form-control-sm"
                    id="phone"
                    value={form.phone}
                    onChange={onChange}
                    disabled={loading}
                  />
                </div>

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
