export default function TimetableModal({
  form,
  onChange,
  onSubmit,
  loading,
  isEditing,
  subjects,
  teachers,
  classes,
  grades
}) {
  return (
    <div className="modal fade" id="exampleModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
      <div className="modal-dialog">
        <div className="modal-content">

          <div className="modal-header">
            <h5 className="modal-title" id="exampleModalLabel">{isEditing ? 'Update Timetable' : 'Add Timetable'}</h5>
            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>

          <div className="modal-body">
            <form>
              {/* Subject dropdown */}
              <div className="mb-2">
                <label htmlFor="subject" className="form-label">Subject</label>
                <select
                  id="subject"
                  className="form-select form-select-sm"
                  value={form.subject}
                  onChange={onChange}
                  disabled={loading}
                >
                  <option value="">Select Subject</option>
                  {subjects.map((s) => (
                    <option key={s.id} value={s.subjectname}>{s.subjectname}</option>
                  ))}
                </select>
              </div>

              {/* Class dropdown */}
              <div className="mb-2">
                <label htmlFor="clas" className="form-label">Class</label>
                <select
                  id="clas"
                  className="form-select form-select-sm"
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

              {/* Grade dropdown */}
              <div className="mb-2">
                <label htmlFor="grade" className="form-label">Grade</label>
                <select
                  id="grade"
                  className="form-select form-select-sm"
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

              {/* Start/Close time */}
              <div className="mb-2 row">
                <div className="col-md-6">
                  <label htmlFor="starttime" className="form-label">Start Time</label>
                  <input
                    type="time"
                    className="form-control form-control-sm"
                    id="starttime"
                    value={form.starttime}
                    onChange={onChange}
                    disabled={loading}
                  />
                </div>
                <div className="col-md-6">
                  <label htmlFor="closetime" className="form-label">Close Time</label>
                  <input
                    type="time"
                    className="form-control form-control-sm"
                    id="closetime"
                    value={form.closetime}
                    onChange={onChange}
                    disabled={loading}
                  />
                </div>
              </div>

              {/* Teacher */}
              <div className="mb-2">
                <label htmlFor="teacher" className="form-label">Teacher</label>
                <select
                  id="teacher"
                  className="form-select form-select-sm"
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

              {/* Day */}
              <div className="mb-2">
                <label htmlFor="day" className="form-label">Day</label>
                <select
                  id="day"
                  className="form-select form-select-sm"
                  value={form.day}
                  onChange={onChange}
                  disabled={loading}
                >
                  <option value="">Select Day</option>
                  {['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'].map(day => (
                    <option key={day} value={day}>{day}</option>
                  ))}
                </select>
              </div>

              {/* Minutes */}
              <div className="mb-2">
                <label htmlFor="minutes" className="form-label">Minutes</label>
                <input
                  type="number"
                  className="form-control form-control-sm"
                  id="minutes"
                  value={form.minutes}
                  onChange={onChange}
                  disabled={loading}
                />
              </div>
            </form>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-sm btn-secondary" data-bs-dismiss="modal" id="closeModalBtn" disabled={loading}>Close</button>
            <button type="button" className="btn btn-sm btn-primary" onClick={onSubmit} disabled={loading}>
              {loading ? 'Submitting...' : (isEditing ? 'Update' : 'Submit')}
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
