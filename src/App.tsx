import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Dashboard } from './pages/dashboard';
import { Forecast } from './pages/forecast_list';
import { Actuals } from './pages/actuals_list';
import { Approvals } from './pages/approvals_list';
import { Admin } from './pages/admin_policy';
import { Login } from './pages/login';
import { Schedule } from './pages/schedule';
import './App.css';

function App() {
  return (

    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/ot/dashboard" element={<Dashboard />} />
        <Route path="/ot/schedule" element={<Schedule />} />
        <Route path="/ot/forecast" element={<Forecast />} />
        <Route path="/ot/actuals" element={<Actuals />} />
        <Route path="/ot/approvals" element={<Approvals />} />
        <Route path="/ot/admin" element={<Admin />} />
      </Routes>
    </Router>
  );
}

export default App;
