import "../dashboard.css";
import { NavLink, Outlet } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHouse,
  faUser,
  faGear,
  faSquarePollVertical,
  faCircleQuestion,
} from "@fortawesome/free-solid-svg-icons";
const Dashboard: React.FC = () => {
  return (
    <>
      <div className="dashboard-container">
        <div className="block"></div>
        <div className="dashboard">
          <nav className="nav">
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
              end
            >
              <FontAwesomeIcon icon={faHouse} />
              Home
            </NavLink>

            <NavLink
              to="/profile"
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              <FontAwesomeIcon icon={faUser} />
              Profile
            </NavLink>

            <NavLink
              to="/settings"
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              <FontAwesomeIcon icon={faGear} />
              Settings
            </NavLink>

            <NavLink
              to="/reports"
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              <FontAwesomeIcon icon={faSquarePollVertical} />
              Reports
            </NavLink>

            <NavLink
              to="/help"
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              <FontAwesomeIcon icon={faCircleQuestion} />
              Help
            </NavLink>
          </nav>
          <div>
            <Outlet />
          </div>
        </div>
      </div>
    </>
  );
};

export default Dashboard;
