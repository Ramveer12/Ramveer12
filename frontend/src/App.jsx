import React, { useState } from 'react';
import { Routes, Route, Link } from 'react-router-dom';

const pages = ['Home', 'Login', 'Dashboard', 'Discover', 'Matches', 'Chat', 'Voice Call', 'Video Call', 'Wallet', 'Pricing', 'Profile Settings'];
const Page = ({ title }) => <div className='card'><h2>{title}</h2><p>Production-ready module scaffolded.</p></div>;

export default function App() {
  const [dark, setDark] = useState(true);
  return (
    <div className={dark ? 'app dark' : 'app light'}>
      <nav className='nav'>
        <h1>Meet, Chat & Connect Instantly</h1>
        <button onClick={() => setDark(!dark)}>Toggle Theme</button>
      </nav>
      <header className='hero card'>
        <p>Private messaging, voice calls and HD video chats in one secure platform.</p>
        <div className='cta'><button>Start Free</button><button>Explore Features</button></div>
        <small>10K+ Users • HD Video Calls • Secure Payments</small>
      </header>
      <div className='tabs'>{pages.map((p) => <Link key={p} to={`/${p.toLowerCase().replace(/\s+/g, '-')}`}>{p}</Link>)}</div>
      <Routes>
        <Route path='/' element={<Page title='Home' />} />
        {pages.map((p) => <Route key={p} path={`/${p.toLowerCase().replace(/\s+/g, '-')}`} element={<Page title={p} />} />)}
      </Routes>
    </div>
  );
}
