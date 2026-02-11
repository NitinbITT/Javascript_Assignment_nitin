import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPencil, faUser } from "@fortawesome/free-solid-svg-icons";
const Profile: React.FC = () => {
  return (
    <div className="content">
      <h1>React Router Dashboard</h1>
      <p className="subtitle">Navigate Between Different Components</p>

      <div className="card">
        <h2>Profile Component</h2>
        <hr />
        <div className="card-content">
          <div className="icon-circle">
            <FontAwesomeIcon icon={faUser} />
          </div>
          <p>This is the Profile component content.</p>
          <button className="btn">
            <FontAwesomeIcon icon={faPencil} />
            Edit Profile
          </button>
        </div>
      </div>

      <div className="route-info">
        <hr />
        Current Route: /profile
      </div>
    </div>
  );
};

export default Profile;
