import { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import { ToastContainer, toast } from "react-toastify";
import { studentService } from "../../services/api";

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

    if (month >= 0 && month <= 3) {
      term = "Term 1";
    } else if (month >= 4 && month <= 7) {
      term = "Term 2";
    } else if (month >= 8 && month <= 11) {
      term = "Term 3";
    }

    setCurrentTerm(term);
  }, []);

  // ===== HELPERS =====

  const getNextTerm = (term) => {
    if (term === "Term 1") return "Term 2";
    if (term === "Term 2") return "Term 3";
    return "Term 1";
  };

  // ===== ACTIONS =====

  const handleEndTerm = async () => {
    const confirm = window.confirm(
      "This will move ALL students to the next term. Do you want to proceed?"
    );
    if (!confirm) return;

    const nextTerm = getNextTerm(currentTerm);

    try {
      await studentService.endTermForAllStudents(nextTerm);
      setCurrentTerm(nextTerm);
      toast.success(`All students moved to ${nextTerm}`);
    } catch (err) {
      toast.error("Failed to update term");
      console.error(err);
    }
  };

  const handleEndYear = async () => {
    const confirm = window.confirm(
      "This will move ALL students to next year and reset to Term 1. Do you want to proceed?"
    );
    if (!confirm) return;

    const nextYear = Number(currentYear) + 1;

    try {
      await studentService.endYearForAllStudents(nextYear);
      setCurrentYear(nextYear);
      setCurrentTerm("Term 1");
      toast.success(`Academic year moved to ${nextYear}`);
    } catch (err) {
      toast.error("Failed to update year");
      console.error(err);
    }
  };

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

          <button
            className="btn btn-primary btn-sm"
            onClick={handleEndYear}
          >
            End Year ({currentYear})
          </button>

          <button
            className="btn btn-primary btn-sm mx-2"
            onClick={handleEndTerm}
          >
            End Current Term ({currentTerm})
          </button>
        </div>
      </div>

      <ToastContainer />
    </div>
  );
}
