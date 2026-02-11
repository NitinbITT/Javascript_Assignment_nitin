import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHouse } from "@fortawesome/free-solid-svg-icons";
const Home: React.FC = () => {
  return (
    <div className="content">
      <h1>React Router Dashboard</h1>
      <p className="subtitle">Navigate Between Different Components</p>

      <div className="card">
        <h2>Home Component</h2>
        <hr />
        <div className="card-content">
          <div className="icon-circle">
            <FontAwesomeIcon icon={faHouse} />
          </div>
          <p>This is the Home component content.</p>
        </div>
      </div>

      <div className="route-info">
        <hr />
        Current Route: /
      </div>
    </div>
  );
};

export default Home;
