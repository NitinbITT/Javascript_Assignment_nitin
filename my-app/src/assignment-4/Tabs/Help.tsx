import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleQuestion } from "@fortawesome/free-solid-svg-icons";
const Help: React.FC = () => {
  return (
    <div className="content">
      <h1>React Router Dashboard</h1>
      <p className="subtitle">Navigate Between Different Components</p>

      <div className="card">
        <h2>Help Component</h2>
        <hr />
        <div className="card-content">
          <div className="icon-circle">
            <FontAwesomeIcon icon={faCircleQuestion} />
          </div>
          <p>This is the Help component content.</p>
        </div>
      </div>

      <div className="route-info">
        <hr />
        Current Route: /help
      </div>
    </div>
  );
};

export default Help;
