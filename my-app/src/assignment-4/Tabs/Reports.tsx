import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSquarePollVertical } from "@fortawesome/free-solid-svg-icons";
const Settings: React.FC = () => {
  return (
    <div className="content">
      <h1>React Router Dashboard</h1>
      <p className="subtitle">Navigate Between Different Components</p>

      <div className="card">
        <h2>Settings Component</h2>
        <hr />
        <div className="card-content">
          <div className="icon-circle">
            <FontAwesomeIcon icon={faSquarePollVertical} />
          </div>
          <p>This is the Settings component content.</p>
        </div>
      </div>

      <div className="route-info">
        <hr />
        Current Route: /settings
      </div>
    </div>
  );
};

export default Settings;
