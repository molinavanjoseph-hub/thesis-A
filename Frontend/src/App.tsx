import { Routes, Route } from "react-router-dom";
import RoleSelectionPage from "./pages/roles_selection";
import RegisterPage from "./pages/register_page";
import LoginPage from "./pages/login_page";

function App() {
  return (
    <Routes>
      <Route path="/" element={<RoleSelectionPage />} />
      <Route path="/register" element={<RoleSelectionPage />} />
      <Route path="/register/employee" element={<RegisterPage />} />
      
      <Route path="/register/applicant" element={<RegisterPage />} />
      <Route path="/login" element={<LoginPage />} />
    </Routes>
  );
}

export default App;
