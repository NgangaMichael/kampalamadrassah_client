import { useState, useEffect } from "react";
import { useAuth } from '../../context/AuthContext';
import { ToastContainer } from 'react-toastify';

export default function Settings() {
  const { user } = useAuth();
  const madrasahId = user?.madrasahId;

  const [currentYear, setCurrentYear] = useState("");
  const [currentTerm, setCurrentTerm] = useState("");

  useEffect(() => {
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth(); // 0 = Jan

    setCurrentYear(year);

    let term = "";

    if (month >= 0 && month <= 2) {
      term = "Jan - Mar";
    } else if (month >= 4 && month <= 6) {
      term = "May - Jul";
    } else if (month >= 8 && month <= 10) {
      term = "Sep - Nov";
    } else {
      term = "Term Break";
    }

    setCurrentTerm(term);
  }, []);

  return (
    <div>
      <div className="card card1">
        <div className="card-body">
          <h6 className="card-title cardt">
            <span>
              <i className="fa-solid fa-circle-dot"></i>
            </span>{" "}
            Settings
          </h6>

          <button className="btn btn-primary btn-sm">
            End Year ({currentYear})
          </button>

          <button className="btn btn-primary btn-sm mx-2">
            End Current Term ({currentTerm})
          </button>
        </div>
      </div>

      <ToastContainer />
    </div>
  );
}
