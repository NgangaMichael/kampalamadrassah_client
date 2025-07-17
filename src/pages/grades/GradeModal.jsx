import React from "react";

export default function GradeModal({ form, handleChange, handleSubmit, loading, editingId }) {
  return (
    <div className="modal fade" id="gradeModal" tabIndex="-1" aria-labelledby="gradeModalLabel" aria-hidden="true">
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title" id="gradeModalLabel">
              {editingId ? "Edit Grade" : "Add Grade"}
            </h5>
            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>
          <div className="modal-body">
            <form>
              <div className="mb-2">
                <label htmlFor="gradename" className="form-label">Grade Name</label>
                <input
                  type="text"
                  className="form-control"
                  id="gradename"
                  value={form.gradename}
                  onChange={handleChange}
                  disabled={loading}
                />
              </div>

              <div className="mb-2">
                <label htmlFor="fees" className="form-label">Fees</label>
                <input
                  type="number"
                  className="form-control"
                  id="fees"
                  value={form.fees}
                  onChange={handleChange}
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
              onClick={handleSubmit}
              disabled={loading}
            >
              {loading ? "Submitting..." : editingId ? "Update" : "Submit"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
