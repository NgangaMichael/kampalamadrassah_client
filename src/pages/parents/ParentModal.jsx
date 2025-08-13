export default function ParentModal({ form, onChange, onSubmit, loading, isEditing }) {
  return (
    <div className="modal fade" id="exampleModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
      <div className="modal-dialog">
        <div className="modal-content">

          <div className="modal-header">
            <h5 className="modal-title" id="exampleModalLabel">
              {isEditing ? 'Update Parent' : 'Add Parent'}
            </h5>
            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>

          <div className="modal-body">
            <form>
              <div className="mb-2">
                <label htmlFor="username" className="form-label">Name</label>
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

              <div className="mb-2">
                <label htmlFor="address" className="form-label">Address</label>
                <input
                  type="text"
                  className="form-control form-control-sm"
                  id="address"
                  value={form.address}
                  onChange={onChange}
                  disabled={loading}
                />
              </div>

              <div className="mb-2">
                <label htmlFor="relationshiptostudent" className="form-label">Relationship</label>
                <select
                    className="form-control form-control-sm"
                    id="relationshiptostudent"
                    value={form.relationshiptostudent}
                    onChange={onChange}
                    disabled={loading}
                >
                    <option value="">Select Relationship</option>
                    <option value="Father">Father</option>
                    <option value="Mother">Mother</option>
                    <option value="Brother">Brother</option>
                    <option value="Sister">Sister</option>
                    <option value="Uncle">Uncle</option>
                    <option value="Aunt">Aunt</option>
                    <option value="Guardian">Guardian</option>
                </select>
              </div>

              <div className="mb-2">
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
