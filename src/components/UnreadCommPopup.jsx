import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { communicationService } from "../services/api";
import { getCommKey } from "../utils/commKey";

export default function UnreadCommPopup() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [show, setShow] = useState(false);
  const [unreadCommIds, setUnreadCommIds] = useState([]);

  useEffect(() => {
    if (!user) return;

    const checkUnread = async () => {
      try {
        const comms = await communicationService.getAllComms();
        if (!comms || comms.length === 0) {
          setShow(false);
          return;
        }

        // Filter to find communications not yet opened
        const unread = comms.filter((comm) => {
          const key = getCommKey(user.id, comm.id);
          return !localStorage.getItem(key);
        });

        if (unread.length > 0) {
          setUnreadCommIds(unread.map((c) => c.id));
          setShow(true);
        } else {
          setUnreadCommIds([]);
          setShow(false);
        }
      } catch (err) {
        console.error("Failed to fetch communications:", err);
      }
    };

    // Initial check
    checkUnread();

    // Poll every 30 seconds for new communications
    const interval = setInterval(checkUnread, 30000);
    return () => clearInterval(interval);
  }, [user]);

  const handleOpen = () => {
    // Mark all unread comms as opened
    unreadCommIds.forEach((id) => {
      const key = getCommKey(user.id, id);
      localStorage.setItem(key, "true");
    });

    setShow(false);
    navigate("/communication");
  };

  if (!show) return null;

  return (
    <div
      className="alert alert-warning position-fixed bottom-0 end-0 m-3 shadow"
      style={{ zIndex: 9999, maxWidth: "320px" }}
    >
      📢 <strong>New Communication</strong>
      <p className="mb-2">
        You have {unreadCommIds.length} new message
        {unreadCommIds.length > 1 ? "s" : ""}. Open the communications page to read.
      </p>

      <button className="btn btn-sm btn-primary" onClick={handleOpen}>
        Open
      </button>
    </div>
  );
}
