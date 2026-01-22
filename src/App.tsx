import { HashRouter, Routes, Route, Outlet, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import Register from './pages/Register'
import Home from './pages/Home'
import DailyBoost from './pages/DailyBoost'
import GoLong from './pages/GoLong'
import Grower from './pages/Grower'
import Qualify from './pages/Qualify'
import Ready from './pages/Ready'
import Recharge from './pages/Recharge'
import WeighIn from './pages/WeighIn'
import Questionnaire from './pages/Questionnaire'
import Dashboard from './pages/Dashboard'
import './App.css'
import { AuthProvider } from './context/AuthContext'
import NavTest from './pages/NavTest'
import Navbar from './components/Navbar'

function LayoutWithNavbar() {
  return (
    <>
      <Navbar />
      <Outlet />
    </>
  )
}

function AppRoutes() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<LayoutWithNavbar />}>
          <Route index element={<Home />} />
          <Route path="home" element={<Home />} />
          <Route path="navtest" element={<NavTest />} />
          <Route path="daily-boost" element={<DailyBoost />} />
          <Route path="go-long" element={<GoLong />} />
          <Route path="grower" element={<Grower />} />
          <Route path="qualify" element={<Qualify />} />
          <Route path="ready" element={<Ready />} />
          <Route path="recharge" element={<Recharge />} />
          <Route path="weigh-in" element={<WeighIn />} />
          <Route path="questionnaire" element={<Questionnaire />} />
          <Route path="dashboard" element={<Dashboard />} />
        </Route>
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
      </Routes>
    </HashRouter>
  )
}

function App() {
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  )
}

export default App
