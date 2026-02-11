import Home from "./Tabs/Home.tsx";
import Reports from "./Tabs/Reports.tsx";
import Profile from "./Tabs/Profile.tsx";
import Help from "./Tabs/Help.tsx";
import Settings from "./Tabs/Settings.tsx";
import Dashboard from "./Tabs/Dashboard.tsx";
import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";
const Layout: React.FC = () => {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Dashboard />}>
            <Route index element={<Home />} />
            <Route path="profile" element={<Profile />} />
            <Route path="help" element={<Help />} />
            <Route path="reports" element={<Reports />} />
            <Route path="settings" element={<Settings />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
};

export default Layout;
