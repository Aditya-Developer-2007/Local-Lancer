import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import HomePage from './pages/HomePage';
import Login from './pages/Login';
import Signup from './pages/Signup';
import ForgotPassword from './pages/ForgotPassword';
import StudentDashboard from './pages/StudentDashboard';
import ShopkeeperDashboard from './pages/ShopkeeperDashboard';
import Settings from './pages/Settings';
import NotFound from './pages/NotFound';
import ProtectedRoute from './components/ProtectedRoute';
import Toast from './components/Toast';
import LoadingSpinner from './components/LoadingSpinner';

function App() {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');

    if (token && userData) {
      try {
        setUser(JSON.parse(userData));
      } catch (error) {
        console.error('Error parsing user data:', error);
        localStorage.clear();
      }
    }
    setIsLoading(false);
  }, []);

  const handleLogin = (userData, token) => {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(userData));
    setUser(userData);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  if (isLoading) {
    return (
      <div className="h-screen bg-dark-950 grid-background flex items-center justify-center">
        <LoadingSpinner size="lg" text="Loading LocalLancer..." />
      </div>
    );
  }

  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={user ? <Navigate to={`/${user.role}`} /> : <HomePage />} />

          <Route 
            path="/login" 
            element={user ? <Navigate to={`/${user.role}`} /> : <Login onLogin={handleLogin} />} 
          />
          <Route 
            path="/signup" 
            element={user ? <Navigate to={`/${user.role}`} /> : <Signup onLogin={handleLogin} />} 
          />
          <Route 
            path="/forgot-password" 
            element={user ? <Navigate to={`/${user.role}`} /> : <ForgotPassword />} 
          />

          <Route 
            path="/student" 
            element={
              <ProtectedRoute user={user} requiredRole="student">
                <StudentDashboard user={user} onLogout={handleLogout} />
              </ProtectedRoute>
            } 
          />

          <Route 
            path="/shopkeeper" 
            element={
              <ProtectedRoute user={user} requiredRole="shopkeeper">
                <ShopkeeperDashboard user={user} onLogout={handleLogout} />
              </ProtectedRoute>
            } 
          />

          <Route 
            path="/settings" 
            element={
              <ProtectedRoute user={user}>
                <Settings user={user} onLogout={handleLogout} />
              </ProtectedRoute>
            } 
          />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </Router>

      <Toast />
    </>
  );
}

export default App;