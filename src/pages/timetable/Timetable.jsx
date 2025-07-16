import { useState, useEffect } from 'react';
import { timetableService } from '../../services/api';

export default function Timetables() {
  const [timetables, setTimetables] = useState([]);
  const [form, setForm] = useState({
    starttime: '',
    closetime: '',
    subject: '',
    teacher: '',
    day: '',
    minutes: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch timetables from API
  useEffect(() => {
    const fetchTimetables = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await timetableService.getAllTimetables();
        setTimetables(data);
      } catch (err) {
        setError('Failed to fetch timetables');
        console.error('Error fetching timetables:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchTimetables();
  }, []);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [id]: value
    }));
  };

  const handleSubmit = async () => {
    setLoading(true);
    setError(null);
    try {
      const newTimetable = await timetableService.createTimetable(form);
      setTimetables((prev) => [...prev, newTimetable]);
      setForm({ starttime: '', closetime: '', subject: '', day: '', teacher: '', minutes: '' }); // Reset form
      // Optionally close modal
      document.getElementById('closeModalBtn')?.click();
    } catch (err) {
      setError('Failed to add timetable');
      console.error('Error creating timetable:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (timetableId) => {
    if (window.confirm('Are you sure you want to delete this timetable?')) {
      setLoading(true);
      setError(null);
      try {
        await timetableService.deleteTimetable(timetableId);
        setTimetables((prev) => prev.filter(timetable => timetable.id !== timetableId));
      } catch (err) {
        setError('Failed to delete timetable');
        console.error('Error deleting timetable:', err);
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <div>
      {error && (
        <div className="alert alert-danger alert-dismissible fade show" role="alert">
          {error}
          <button type="button" className="btn-close" onClick={() => setError(null)}></button>
        </div>
      )}

      <button 
        type="button" 
        className="btn btn-light btn-sm float-end" 
        data-bs-toggle="modal" 
        data-bs-target="#exampleModal"
        disabled={loading}
      >
        Add Timetable
      </button>

      <div className="modal fade" id="exampleModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="" id="exampleModalLabel">Add Timetable</h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div className="modal-body">
              <form>
                <div className="mb-2">
                  <label htmlFor="subject" className="form-label">Subject</label>
                  <input 
                    type="text" 
                    className="form-control" 
                    id="subject" 
                    value={form.subject} 
                    onChange={handleChange} 
                    disabled={loading}
                  />
                </div>
                <div className="mb-2">
                  <div className='row'>
                    <div className='col-md-6'>
                      <label htmlFor="starttime" className="form-label">Start Time</label>
                      <input 
                        type="text" 
                        className="form-control" 
                        id="starttime" 
                        value={form.starttime} 
                        onChange={handleChange} 
                        disabled={loading}
                      />
                    </div>
                    <div className='col-md-6'>
                      <label htmlFor="closetime" className="form-label">Close Time</label>
                      <input 
                        type="text" 
                        className="form-control" 
                        id="closetime" 
                        value={form.closetime} 
                        onChange={handleChange} 
                        disabled={loading}
                      />
                    </div>
                  </div>
                </div>
                
                <div className="mb-2">
                  <label htmlFor="teacher" className="form-label">Teacher</label>
                  <input 
                    type="text" 
                    className="form-control" 
                    id="teacher" 
                    value={form.teacher} 
                    onChange={handleChange} 
                    disabled={loading}
                  />
                </div>
                <div className="mb-2">
                  <label htmlFor="minutes" className="form-label">Minutes</label>
                  <input 
                    type="number" 
                    className="form-control" 
                    id="minutes" 
                    value={form.minutes} 
                    onChange={handleChange} 
                    disabled={loading}
                  />
                </div>
                <div className="mb-2">
                  <label htmlFor="day" className="form-label">Day</label>
                  <input 
                    type="text" 
                    className="form-control" 
                    id="day" 
                    value={form.day} 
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
                {loading ? 'Submitting...' : 'Submit'}
              </button>
            </div>
          </div>
        </div>
      </div>

      <h6>Timetables List</h6>
      {loading && <div className="text-center">Loading...</div>}
      <table className="table table-striped">
        <thead>
          <tr>
            <th scope="col">#</th>
            <th scope="col">Subject</th>
            <th scope="col">Teacher</th>
            <th scope="col">Day</th>
            <th scope="col">Minutes</th>
            <th scope="col">Starttime</th>
            <th scope="col">Closetime</th>
            <th scope="col">Minutes</th>
          </tr>
        </thead>
        <tbody>
          {timetables.map((timetable, index) => (
            <tr key={timetable.id || index}>
              <td>{index + 1}</td>
              <td>{timetable.subject}</td>
              <td>{timetable.teacher}</td>
              <td>{timetable.day}</td>
              <td>{timetable.minutes}</td>
              <td>{timetable.starttime}</td>
              <td>{timetable.closetime}</td>
              <td>{timetable.minutes}</td>
              <td>{timetable.createdAt?.substring(0, 10)}</td>
              <td>
                <i className="fa-solid fa-eye" style={{cursor: 'pointer'}}></i>
                <i className="fa-solid fa-pen-to-square mx-1" style={{cursor: 'pointer'}}></i>
                <i 
                  className="fa-solid fa-trash" 
                  style={{cursor: 'pointer'}} 
                  onClick={() => handleDelete(timetable.id)}
                ></i>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}