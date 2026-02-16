import { useState, useEffect } from "react";
import { communicationService} from "../../services/api";
import CommunicationModal from "./CommunicationModal";
import { useAuth } from '../../context/AuthContext';
import { ToastContainer, toast } from 'react-toastify';
import { usePermissions } from '../../hooks/usePermissions';

export default function Communication() {
  const { user } = useAuth();
  const madrasahId = user?.madrasahId;
  const { isAdmin } = usePermissions();

  const [comms, setComms] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({ title: "", content: "", type: "" });
  const [loading, setLoading] = useState(false);
  const [expandedCards, setExpandedCards] = useState(new Set()); // Track expanded cards

  const totalComms = comms.length;

  useEffect(() => {
  if (!user) return;

  const key = `comm_opened_user_${user.id}`;
  localStorage.setItem(key, "true");
}, [user]);


  // Fetch communications
    // useEffect(() => {
    //   const fetchCommunications = async () => {
    //     setLoading(true);
    //     try {
    //       const data = await communicationService.getAllComms();
    //       setComms(data);
    //     } catch (err) {
    //       toast.error("Failed to fetch communications, Try again");
    //       console.error("Error fetching communications:", err);
    //     } finally {
    //       setLoading(false);
    //     }
    //   };
    //   fetchCommunications();
    // }, []);

    useEffect(() => {
  const fetchCommunications = async () => {
    setLoading(true);
    try {
      let data = await communicationService.getAllComms();

      // If user is a Parent, filter to only general type
      if (user?.designation === "Parent") {
        data = data.filter(comm => comm.type === "General");
      }

      setComms(data);
    } catch (err) {
      toast.error("Failed to fetch communications, Try again");
      console.error("Error fetching communications:", err);
    } finally {
      setLoading(false);
    }
  };

  if (user) {
    fetchCommunications();
  }
}, [user]);


  // Function to toggle card expansion
  const toggleCardExpansion = (commId, event) => {
    // Prevent any event bubbling
    if (event) {
      event.stopPropagation();
    }
    
    setExpandedCards(prev => {
      const newSet = new Set(prev);
      if (newSet.has(commId)) {
        newSet.delete(commId);
      } else {
        newSet.add(commId);
      }
      return newSet;
    });
  };

  // Function to truncate text to specified word count
  // Function to truncate text safely
const truncateText = (text, wordLimit = 30) => {
  if (typeof text !== 'string') {
    // If it's null/undefined/object, safely stringify or fallback
    text = text ? String(text) : "";
  }

  const words = text.split(' ');
  if (words.length <= wordLimit) {
    return { text, needsTruncation: false };
  }
  return {
    text: words.slice(0, wordLimit).join(' '),
    needsTruncation: true
  };
};

  const handleChange = (e) => {
    const { id, value } = e.target;
    setForm((prev) => ({ ...prev, [id]: value }));
  };
  
    const handleSubmit = async () => {
      const requiredFields = [
        { key: 'title', label: 'Title' },
        { key: 'content', label: 'Content' }
      ];

      const missingFields = requiredFields.filter(field => !form[field.key]?.toString().trim());

      if (missingFields.length > 0) {
        const missingLabels = missingFields.map(field => field.label).join(', ');
        toast.error(`Missing: ${missingLabels}`);
        return;
      }

      setLoading(true);
      try {
        const payload = {
          ...form,
          status: 1, // Or whatever default your DB expects (e.g., 0 for inactive, 1 for active)
          user: user?.id || user?.name, // Use the unique identifier for the user
          deletestatus: 0,
          madrasahid: madrasahId
        };

        if (editingId) {
          const updatedComm = await communicationService.updateComm(editingId, payload);
          setComms((prev) => prev.map((g) => (g.id === editingId ? updatedComm : g)));
          toast.success("Communication Updated Successfully");
        } else {
          const newComm = await communicationService.createComms(payload);
          setComms((prev) => [...prev, newComm]);
          toast.success("Communication Added Successfully");
        }

        setForm({ title: "", content: "", type: "", madrasahid: madrasahId });
        setEditingId(null);
        document.getElementById("closeModalBtn")?.click();
      } catch (err) {
        toast.error("Failed to add Communication");
        console.log(err);
      } finally {
        setLoading(false);
      }
    };

    const handleDelete = async (commId) => {
        if (window.confirm("Are you sure you want to delete this communication?")) {
          setLoading(true);
          try {
            await communicationService.deleteComm(commId);
            setComms((prev) => prev.filter((comm) => comm.id !== commId));
            // Remove any expanded states for this communication
            setExpandedCards(prev => {
              const newSet = new Set(prev);
              // Remove all entries that start with this commId (handles the uniqueId format)
              Array.from(newSet).forEach(id => {
                if (id.toString().startsWith(commId.toString())) {
                  newSet.delete(id);
                }
              });
              return newSet;
            });
            toast.success("Communication Deleted Successfully");
          } catch (err) {
            toast.error("Communication Unable To Delete, Try Again");
            console.error("Error deleting communication:", err);
          } finally {
            setLoading(false);
          }
        }
      };
    
      const filteredComms = comms.filter((comm) =>
        comm.title.toLowerCase().includes(searchTerm.toLowerCase())
      );

  return (
    <div>
      <CommunicationModal
        form={form}
        handleChange={handleChange}
        handleSubmit={handleSubmit}
        loading={loading}
        editingId={editingId}
      />

      <div className="card card1">
        <div className="card-body">
          <h6 className="card-title cardt"> <span><i className="fa-solid fa-circle-dot"></i></span> Communications</h6>
          {/* <button
            className="btn btn-sm btn-light float-end"
            data-bs-toggle="modal"
            data-bs-target="#commModel"
            onClick={() => {
              setForm({ gradename: "", fees: "", type: "Internal", madrasahid: madrasahId, user: user, deletestatus: 0, status: 0 });
              setEditingId(null);
            }}
            disabled={loading}
          >
            Communicate
          </button> */}
          {isAdmin && (
            <button
              className="btn btn-sm btn-light float-end"
              data-bs-toggle="modal"
              data-bs-target="#commModel"
              onClick={() => {
                setForm({ title: "", content: "", type: "Internal", madrasahid: madrasahId });
                setEditingId(null);
              }}
            >
              Communicate
            </button>
          )}

          <input
            type="text"
            className="form-control form-control-sm w-25 float-end mx-1"
            placeholder="Search by title"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <div className=''>
            <p className="my-1">Total number of Communications: <span className="fw-bold">{totalComms}</span></p>
          </div>
        </div>
      </div>

      <div className="row mt-4">
        {filteredComms.length > 0 ? (
        filteredComms.map((comm, index) => {
          // Use a unique identifier that combines id and index for extra safety
          const uniqueId = `${comm.id}-${index}`;
          const isExpanded = expandedCards.has(uniqueId);
          const { text: truncatedText, needsTruncation } = truncateText(comm.content, 30);
          
          return (
            <div className="col-md-4 mb-3" key={uniqueId}>
              <div className="card shadow-sm">
                <div className="card-body">
                  <h5 className="card-title">Title: {comm.title}</h5>
                  <h6 className="text-muted">Type: {comm.type}</h6>
                  <p className="card-text">
                    {isExpanded ? comm.content : truncatedText}
                    {needsTruncation && (
                      <span
                        className="text-primary ms-2"
                        style={{ 
                          cursor: "pointer", 
                          textDecoration: "underline",
                          fontSize: "0.9em",
                          fontWeight: "500"
                        }}
                        onClick={(event) => toggleCardExpansion(uniqueId, event)}
                      >
                        {isExpanded ? "See less" : "...See more"}
                      </span>
                    )}
                  </p>
                </div>
                <div className="card-footer bg-transparent border-0">  
                  <small className="text-muted">
                    Posted on: {new Date(comm.createdAt).toLocaleDateString()} at {new Date(comm.createdAt).toLocaleTimeString()}
                  </small>  
                      
                  <i
                    className="fa-solid fa-pen-to-square mx-1 float-end"
                    style={{ cursor: "pointer" }}
                    data-bs-toggle="modal"
                    data-bs-target="#commModel"
                    onClick={() => {
                      setForm({ title: comm.title, content: comm.content, type: comm.type });
                      setEditingId(comm.id);
                    }}
                  ></i>
                  <i
                    className="fa-solid fa-trash ms-2 float-end"
                    style={{ cursor: "pointer" }}
                    onClick={() => handleDelete(comm.id)}
                  ></i>
                </div>
              </div>
            </div>
          );
        })):(
          <tr>
            <td colSpan="9" className="text-center">
              No Communications found.
            </td>
          </tr>
        )}
      </div>
      <ToastContainer />
    </div>
  )
}