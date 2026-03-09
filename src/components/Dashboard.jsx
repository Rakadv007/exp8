import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const Dashboard = () => {
  const { isLoggedIn, toggleAuth } = useContext(AuthContext);

  console.log("Dashboard Re-rendered");

  return (
    <div className="dashboard">
      <h3 className="dashboard-title">Dashboard</h3>
      <div className="dashboard-content">
        <p className="dashboard-text">
          {isLoggedIn ? "Welcome back! You're logged in." : "Please log in to access your dashboard."}
        </p>
        <button
          onClick={toggleAuth}
          className={`dashboard-button ${isLoggedIn ? 'logout' : 'login'}`}
        >
          {isLoggedIn ? "Logout" : "Login"}
        </button>
      </div>
    </div>
  );
};

export default Dashboard;