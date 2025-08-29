export default function CommunicationModal({ form, handleChange, handleSubmit, loading, editingId }) {
  return (
    <div className="modal fade" id="commModel" tabIndex="-1" aria-labelledby="commModelLabel" aria-hidden="true">
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title" id="commModelLabel">
              {editingId ? "Edit Info" : "Add Info"}
            </h5>
            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>
          <div className="modal-body">
            <form>
              <div className="mb-2">
                <label htmlFor="title" className="form-label">Title</label>
                    <input
                    type="text"
                    className="form-control"
                    id="title"
                    value={form.title}
                    onChange={handleChange}
                    disabled={loading}
                    />
                </div>

                <div className="mb-2">
                    <label htmlFor="content" className="form-label">Content</label>
                    <textarea
                        className="form-control"
                        id="content"
                        value={form.content}
                        onChange={handleChange}
                        disabled={loading}
                        rows={3} // Optional: controls height
                    />
                </div>

                <div className="mb-2">
                  <label htmlFor="type" className="form-label">Communication Type</label>
                  <select
                    id="type"
                    className="form-select"
                    value={form.type}
                    onChange={handleChange}
                    disabled={loading}
                  >
                    <option value="Internal">Internal</option>
                    <option value="General">General</option>
                  </select>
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
