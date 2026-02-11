import React from "react";
import useStatus from "./UserStatus-hook";
import "./Styles/userstatus.css";

interface StatusProps {
  friendId: number;
  name: string;
}

const Status: React.FC<StatusProps> = ({ friendId, name }) => {
  const status = useStatus(friendId);

  return (
    <div className="status-card">
      <div className="status-info">
        <span className={`status-indicator ${status.toLowerCase()}`} />
        <p>
          {name} is <strong>{status}</strong>
        </p>
      </div>
    </div>
  );
};

export default Status;
