import { useState } from 'react';
import back from './assets/background.mp4';
import logo from './assets/logo.png';
import './App.css';
import Home from './Home.jsx';
import Login from './Login.jsx';
import Profile from './Profile.jsx';

function App() {
  const [page, setPage] = useState('splash');
  const [user, setUser] = useState(null);

  if (page === 'splash') {
    return (
      <div className="hero-container">
        <video autoPlay loop muted className="background-video">
          <source src={back} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="overlay">
          <div className="logo-title">
            <img src={logo} alt="Mind Matters Logo" className="logo" />
            <h1 className="title">NP Fish Company</h1>
          </div>
          <h2 className="subtitle">
            "Fresh From the <span className='highlight'>Ocean</span> to Your <span className='highlight'>Plate.</span>"
          </h2>
          <p className="desc">
            "Catch fresh, choose quality, and taste the sea with OceanBite."
          </p>
          <button className="get-started-btn" onClick={() => setPage('home')}>
            Get Started <span className="arrow">→</span>
          </button>
        </div>
      </div>
    );
  }
  if (page === 'login') {
    return <Login onLoginSuccess={(username) => { setUser(username); setPage('home'); }} />;
  }
  if (page === 'home') {
    return <Home onSignInClick={() => setPage('login')} user={user} onProfileClick={() => setPage('profile')} />;
  }
  if (page === 'profile') {
    return <Profile user={user} onLogout={() => { setUser(null); setPage('login'); }} onBack={() => setPage('home')} />;
  }
  return null;
}

export default App
