import { useState, useEffect } from "react";

const countriesWithCities = {
  Kenya: ["Nairobi", "Mombasa", "Kisumu", "Eldoret", "Nakuru"],
  Uganda: ["Kampala", "Entebbe", "Jinja", "Gulu", "Mbale"],
  Tanzania: ["Dar es Salaam", "Dodoma", "Arusha", "Mwanza", "Zanzibar"],
  Rwanda: ["Kigali", "Butare", "Gitarama", "Ruhengeri", "Byumba"],
  Burundi: ["Bujumbura", "Gitega", "Ngozi", "Ruyigi", "Muyinga"],
  SouthSudan: ["Juba", "Wau", "Malakal", "Yei", "Bor"],
};

export default function MadrasahModal({ form, handleChange, handleSubmit, loading, editingId }) {
  const [availableCities, setAvailableCities] = useState([]);

  useEffect(() => {
    if (form.country && countriesWithCities[form.country]) {
      setAvailableCities(countriesWithCities[form.country]);
    } else {
      setAvailableCities([]);
    }
  }, [form.country]);

  return (
    <div className="modal fade" id="madrasahModal" tabIndex="-1" aria-labelledby="MadrasahModalLabel" aria-hidden="true">
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title" id="MadrasahModalLabel">
              {editingId ? "Edit Madrasah" : "Add Madrasah"}
            </h5>
            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>
          <div className="modal-body">
            <form>
              <div className="mb-2">
                <label htmlFor="name" className="form-label">Madrasah Name</label>
                <input
                  type="text"
                  className="form-control"
                  id="name"
                  value={form.name}
                  onChange={handleChange}
                  disabled={loading}
                />
              </div>

              <div className="mb-2">
                <label htmlFor="location" className="form-label">Location</label>
                <input
                  type="text"
                  className="form-control"
                  id="location"
                  value={form.location}
                  onChange={handleChange}
                  disabled={loading}
                />
              </div>

              <div className="mb-2">
                <label htmlFor="country" className="form-label">Country</label>
                <select
                  className="form-select"
                  id="country"
                  value={form.country}
                  onChange={handleChange}
                  disabled={loading}
                  name="country"
                >
                  <option value="">Select Country</option>
                  {Object.keys(countriesWithCities).map((country) => (
                    <option key={country} value={country}>
                      {country}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mb-2">
                <label htmlFor="city" className="form-label">City</label>
                <select
                  className="form-select"
                  id="city"
                  value={form.city}
                  onChange={handleChange}
                  disabled={loading || !form.country}
                  name="city"
                >
                  <option value="">Select City</option>
                  {availableCities.map((city) => (
                    <option key={city} value={city}>
                      {city}
                    </option>
                  ))}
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
