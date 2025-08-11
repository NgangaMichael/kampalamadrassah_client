export default function ExpenseModal({
  form,
  onChange,
  onSubmit,
  loading,
  isEditing,
}) {
  const categoryOptions = ["Utilities", "Rent", "Supplies", "Maintenance", "Miscellaneous"];
  const paymentOptions = ["Cash", "Bank Transfer", "Cheque", "Mobile Money"];

  return (
    <div className="modal fade" id="exampleModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title" id="exampleModalLabel">{isEditing ? 'Update Expense' : 'Add Expense'}</h5>
            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>
          <div className="modal-body">
            <form>
              {/* Category Dropdown */}
              <div className="mb-2">
                <label className="form-label">Category</label>
                <select id="category" className="form-select" value={form.category} onChange={onChange}>
                  <option value="">Select Category</option>
                  {categoryOptions.map((cat, idx) => (
                    <option key={idx} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              {/* Description */}
              <div className="mb-2">
                <label className="form-label">Description</label>
                <textarea className="form-control" id="description" value={form.description} onChange={onChange}></textarea>
              </div>

              {/* Amount */}
              <div className="mb-2">
                <label className="form-label">Amount</label>
                <input type="number" className="form-control" id="amount" value={form.amount} onChange={onChange} />
              </div>

              {/* Payment Method Dropdown */}
              <div className="mb-2">
                <label className="form-label">Payment Method</label>
                <select id="paymentmethod" className="form-select" value={form.paymentmethod} onChange={onChange}>
                  <option value="">Select Payment Method</option>
                  {paymentOptions.map((pm, idx) => (
                    <option key={idx} value={pm}>{pm}</option>
                  ))}
                </select>
              </div>

              {/* Paid To */}
              <div className="mb-2">
                <label className="form-label">Paid To</label>
                <input type="text" className="form-control" id="paidto" value={form.paidto} onChange={onChange} />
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
