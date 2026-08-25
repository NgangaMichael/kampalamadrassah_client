import { useState, useEffect } from "react";
import { archiveService } from "../../services/api";
import { ToastContainer, toast } from 'react-toastify';

export default function Archive() {

  const [archives, setArchives] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filterType, setFilterType] = useState('');

  const filteredArchives = filterType
  ? archives.filter(arc => arc.entity_type === filterType)
  : archives;

  const totalArchives = filteredArchives.length;

  // Fetch archives
  useEffect(() => {
    const fetchGrades = async () => {
      setLoading(true);
      try {
        // const data = await archiveService.getAllGrades();
        const data = await archiveService.getAllArchives();
        setArchives(data);
      } catch (err) {
        toast.error("Failed to fetch archives, Tray again");
        console.error("Error fetching archives:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchGrades();
  }, []);

  const handleRestoreitem = async (archiveId) => {
      if (window.confirm("You are about to RESTORE this item?")) {
      setLoading(true);
      try {
        await archiveService.updateArchive(archiveId);
        setArchives((prev) => prev.filter((archive) => archive.id !== archiveId));
        toast.success("Archive Restored Succesfully");
      } catch (err) {
        toast.error("Archive Unable To Restore, Try Again");
        console.error("Error Restoring archive:", err);
      } finally {
        setLoading(false);
      }
    }
  };

  const handleDelete = async (archiveId) => {
    if (window.confirm("You are about to delete this item permanently?")) {
      setLoading(true);
      try {
        await archiveService.deleteArchive(archiveId);
        setArchives((prev) => prev.filter((archive) => archive.id !== archiveId));
        toast.success("Archive Delete Succesfully");
      } catch (err) {
        toast.error("Archive Unable To Delete, Try Again");
        console.error("Error deleting archive:", err);
      } finally {
        setLoading(false);
      }
    }
  };

  const archiveTypes = [...new Set(archives.map(a => a.entity_type))];

  return (
    <div>    
      <div className="card card1">
        <div className="card-body">
          <h6 className="card-title cardt"> <span><i class="fa-solid fa-circle-dot"></i></span> Archive List</h6>
          <div className=''>
            <p className="my-1">Total number of lists: <span className="fw-bold">{totalArchives}</span></p>
          </div>

          <select
            className="form-select form-select-sm w-auto float-end"
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
          >
            <option value="">All Types</option>
            {archiveTypes.map(type => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>

        </div>
      </div>
      
      {loading && <div className="text-center">Loading...</div>}
      <div style={{ maxHeight: 'calc(100vh - 280px)', overflowY: 'auto' }}>
      <table className="table table-striped">
        <thead>
          <tr>
            <th>#</th>
            <th>Type</th>
            <th>Data</th>
            <th>User</th>
            <th>Created</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredArchives.length > 0 ? (
          filteredArchives.map((archive, index) => (
            <tr key={archive.id || index}>
              <td>{index + 1}</td>
              <td>{archive.entity_type}</td>
              <td>{archive.data}</td>
              <td>{archive.archived_by}</td>
              <td>{archive.createdAt?.substring(0, 10)}</td>
              <td>
                <i 
                  className="fa-solid fa-arrow-rotate-left" 
                  style={{cursor: 'pointer'}}
                  onClick={() => handleRestoreitem(archive.id)}
                ></i>
                <i
                  className="fa-solid fa-trash ms-2"
                  style={{ cursor: "pointer" }}
                  onClick={() => handleDelete(archive.id)}
                ></i>
              </td>
            </tr>
          ))):(
            <tr>
              <td colSpan="9" className="text-center">
                No Archives found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
      </div>
    <ToastContainer />
    </div>
  );
}
