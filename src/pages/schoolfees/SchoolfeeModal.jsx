// src/components/Modals/SchoolfeeModal.jsx
export default function SchoolfeeModal({ form, handleChange, handleSubmit, loading, editingId, students, parents }) {
  return (
    <div className="modal fade" id="exampleModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-header">
            {/* <h5 className="modal-title" id="exampleModalLabel">Add Schoolfee</h5> */}
            <h5 className="modal-title" id="exampleModalLabel">
            {editingId ? 'Edit School Fee' : 'Add School Fee'}
            </h5>
            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>
          <div className="modal-body">
            <form>
              <div className="mb-2">
                <label htmlFor="student" className="form-label">Student</label>
                <select
                  id="student"
                  className="form-select"
                  value={form.studentId} // store ID instead of name
                  onChange={(e) => {
                      const selectedId = e.target.value;
                      const selectedStudent = students.find((s) => s.id === parseInt(selectedId));

                      // update both studentId and student name in the form
                      handleChange({ target: { id: 'studentId', value: selectedId } });
                      handleChange({ target: { id: 'student', value: selectedStudent?.name || '' } });
                  }}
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
              <div className="mb-2">
                <div className='row'>
                  <div className='col-md-6'>
                    <label htmlFor="amount" className="form-label">Amount</label>
                    <input 
                      type="text" 
                      className="form-control" 
                      id="amount" 
                      value={form.amount} 
                      onChange={handleChange} 
                      disabled={loading}
                    />
                  </div>
                  <div className='col-md-6'>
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

                </div>
              </div>
              <div className="mb-2">
                <label htmlFor="year" className="form-label">Year</label>
                <input 
                  type="date" 
                  className="form-control" 
                  id="year" 
                  value={form.year} 
                  onChange={handleChange} 
                  disabled={loading}
                />
              </div>
              <div className="mb-2">
                <label htmlFor="parent" className="form-label">Parent</label>
                <select
                    id="parent"
                    className="form-select"
                    value={form.parent}
                    onChange={handleChange}
                    disabled={loading}
                >
                    <option value="">Select Parent</option>
                    {parents.map((parent) => (
                    <option key={parent.id} value={parent.id}>
                        {parent.username}
                    </option>
                    ))}
                </select>
                </div>
              {/* <div className="mb-2">
                <label htmlFor="balance" className="form-label">Balance</label>
                <input 
                  type="number" 
                  className="form-control" 
                  id="balance" 
                  value={form.balance} 
                  onChange={handleChange} 
                  disabled={loading}
                />
              </div> */}
            </form>
          </div>
          <div className="modal-footer">
            <button 
              type="button" 
              className="btn btn-sm btn-secondary" 
              data-bs-dismiss="modal"
              id="closeModalBtn"
              disabled={loading}
            >
              Close
            </button>
            <button 
              type="button" 
              className="btn btn-sm btn-primary" 
              onClick={handleSubmit}
              disabled={loading}
            >
                {loading ? 'Submitting...' : editingId ? 'Update' : 'Submit'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
