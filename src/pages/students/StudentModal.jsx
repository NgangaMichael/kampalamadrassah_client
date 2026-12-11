import React from 'react';

export default function StudentModal({ form, onChange, onSubmit, loading, grades, parents, clases, isEditing }) {
  return (
    <div className="modal fade" id="exampleModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">
              {isEditing ? 'Update Student' : 'Add Student'}
            </h5>
            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>
          <div className="modal-body">
            <form>
              {/* Name */}
              <div className="mb-2">
                <label htmlFor="name" className="form-label">Name</label>
                <input 
                  type="text" 
                  className="form-control" 
                  id="name" 
                  value={form.name || ''} 
                  onChange={onChange} 
                  disabled={loading}
                />
              </div>

              {/* Age, DOB, Gender, Band */}
              <div className="mb-2">
                <div className='row'>
                  <div className='col-md-3'>
                    <label htmlFor="age" className="form-label">Age</label>
                    <input 
                      type="number" 
                      className="form-control" 
                      id="age" 
                      value={form.age || ''} 
                      onChange={onChange} 
                      disabled={loading}
                    />
                  </div>
                  {/* ✅ Added Date of Birth */}
                  <div className='col-md-3'>
                    <label htmlFor="dob" className="form-label">Date of Birth</label>
                    <input 
                      type="date" 
                      className="form-control" 
                      id="dob" 
                      value={form.dob || ''} 
                      onChange={onChange} 
                      disabled={loading}
                    />
                  </div>
                  <div className="col-md-3">
                    <label htmlFor="gender" className="form-label">Gender</label>
                    <select
                      className="form-control"
                      id="gender"
                      value={form.gender || ''}
                      onChange={onChange}
                      disabled={loading}
                    >
                      <option value="">Select Gender</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                    </select>
                  </div>
                  <div className='col-md-3'>
                    <label htmlFor="grade" className="form-label">Band</label>
                    <select
                      id="grade"
                      className="form-control"
                      value={form.grade || ''}
                      onChange={onChange}
                      disabled={loading}
                    >
                      <option value="">Select Band</option>
                      {grades.map(grade => (
                        <option key={grade.id} value={grade.id}>
                          {grade.gradename}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Parents, Class, Term, Year, Date of Admission */}
              <div className="mb-2">
                <div className='row g-2'>
                  <div className='col-md-6'>
                    <label htmlFor="parent" className="form-label">Parent</label>
                    <select
                      id="parent"
                      className="form-control"
                      value={form.parent || ''}
                      onChange={onChange}
                      disabled={loading}
                    >
                      <option value="">Select Parent</option>
                      {parents.map(parent => (
                        <option key={parent.id} value={parent.id}>
                          {parent.username}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className='col-md-6'>
                    <label htmlFor="parent2" className="form-label">Secondary Parent (Optional)</label>
                    <select
                      id="parent2"
                      className="form-control"
                      value={form.parent2 || ''}
                      onChange={onChange}
                      disabled={loading}
                    >
                      <option value="">None</option>
                      {parents.map(parent => (
                        parent.id !== parseInt(form.parent) && (
                          <option key={parent.id} value={parent.id}>{parent.username}</option>
                        )
                      ))}
                    </select>
                  </div>

                  <div className='col-md-6'>
                    <label htmlFor="clas" className="form-label">Class</label>
                    <select
                      id="clas"
                      className="form-control"
                      value={form.clas || ''}
                      onChange={onChange}
                      disabled={loading}
                    >
                      <option value="">Select Class</option>
                      {clases.map(clas => (
                        <option key={clas.id} value={clas.id}>
                          {clas.clas}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="col-md-6">
                    <label htmlFor="term" className="form-label">Term</label>
                    <select
                      className="form-control"
                      id="term"
                      value={form.term || ''}
                      onChange={onChange}
                      disabled={loading}
                    >
                      <option value="">Select Term</option>
                      <option value="term 1">Term 1</option>
                      <option value="term 2">Term 2</option>
                      <option value="term 3">Term 3</option>
                    </select>
                  </div>

                  <div className="col-md-6">
                    <label htmlFor="year" className="form-label">Year</label>
                    <input 
                      type="date" 
                      className="form-control" 
                      id="year" 
                      value={form.year || ''} 
                      onChange={onChange} 
                      disabled={loading}
                    />
                  </div>

                  {/* ✅ Added Date of Admission */}
                  <div className="col-md-6">
                    <label htmlFor="doadm" className="form-label">Date of Admission</label>
                    <input 
                      type="date" 
                      className="form-control" 
                      id="doadm" 
                      value={form.doadm || ''} 
                      onChange={onChange} 
                      disabled={loading}
                    />
                  </div>
                </div>
              </div>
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
              onClick={onSubmit}
              disabled={loading}
            >
              {loading ? (isEditing ? 'Updating...' : 'Submitting...') : (isEditing ? 'Update' : 'Submit')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}