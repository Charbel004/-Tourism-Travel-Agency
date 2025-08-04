import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Packages from './pages/Packages';
import Booking from './pages/Booking';
import Team from './pages/Team';
import Error from './pages/Error';
import Contact from './pages/Contact';
import Products from './pages/Products';
import ThailandTrip from './pages/Thailand';
import IndonesiaTrip from './pages/Indonesia';
import MalaysiaTrip from './pages/Malaysia';
import PaymentPage from './pages/Payment';
import TaiwanTrip from './pages/Taiwan';
import ChinaTrip from './pages/China';
import VietnamTrip from './pages/Vietnam';
import Checkout from './pages/Checkout';
import PaymentList from './pages/PaymentList';
import AuthScreen from './pages/AuthScreen';
import PrivacyPolicy from './pages/PrivacyPolicy'; 
import TermsCondition from './pages/TermsCondition';

export default function App() {
  const [user, setUser] = useState(null); // Manage user state
  const [isLoggedIn, setIsLoggedIn] = useState(false); // Manage login status

  // Check if the user is already logged in (using localStorage or sessionStorage)
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
      setIsLoggedIn(true);
    }
  }, []);

  // Function to handle login
  const handleLogin = (userInfo) => {
    setUser(userInfo);
    setIsLoggedIn(true);
    localStorage.setItem('user', JSON.stringify(userInfo)); // Store user info in localStorage
  };

  // Function to handle logout
  const handleLogout = () => {
    setUser(null);
    setIsLoggedIn(false);
    localStorage.removeItem('user'); // Remove user info from localStorage
  };

  return (
    <div>
      <Header user={user} isLoggedIn={isLoggedIn} handleLogout={handleLogout} />
      <Routes>
        <Route path="/authscreen" element={<AuthScreen handleLogin={handleLogin} />} />
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/services' element={<Services />} />
        <Route path='/packages' element={<Packages />} />
        <Route path='/booking' element={<Booking user={user} isLoggedIn={isLoggedIn}/>} />
        <Route path='/team' element={<Team />} />
        <Route path='/error' element={<Error />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/products' element={<Products isLoggedIn={isLoggedIn}/>} />
        <Route path='/thailand' element={<ThailandTrip />} />
        <Route path='/Indonesia' element={<IndonesiaTrip />} />
        <Route path='/Malaysia' element={<MalaysiaTrip />} />
        <Route path='/Payment' element={<PaymentPage user={user} isLoggedIn={isLoggedIn}/>} />
        <Route path='/Taiwan' element={<TaiwanTrip />} />
        <Route path='/China' element={<ChinaTrip />} />
        <Route path='/Vietnam' element={<VietnamTrip />} />
        <Route path='/Checkout' element={<Checkout user={user} isLoggedIn={isLoggedIn}/>} />
        <Route path='/PaymentList' element={<PaymentList user={user} isLoggedIn={isLoggedIn}/>} />
        <Route path='/PrivacyPolicy' element={<PrivacyPolicy />} />
        <Route path='/TermsCondition' element={<TermsCondition />} />
      </Routes>
      <Footer />
    </div>
  );
}