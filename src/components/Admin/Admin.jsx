import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { authService } from "../../util/auth";  
import AdminLayout from "./Layout/Layout";
import Dashboard from "./Component/Dashboard/MyDashboard"; 
const Admin = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    if (!authService.isAuthenticated()) {
      navigate("/");
    } else {
      setUser(authService.getUser());
    }
  }, [navigate]);

  const handleLogout = () => {
    authService.logout();
    navigate("/");
  };

  if (!user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-950 p-6 text-slate-300">
        Loading...
      </div>
    );
  }

  return (
    <AdminLayout user={user} onLogout={handleLogout}>
      <Dashboard />
    </AdminLayout>
  );
};

export default Admin;