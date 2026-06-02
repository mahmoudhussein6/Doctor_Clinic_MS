import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Navbar from './Navbar';
import Hero from './Hero';
import AboutUs from './AboutUs';
import Services from './Services';
import Features from './Features';
import Footer from './Footer';

const ADMIN_EMAIL = 'kottpkamal@gmail.com';

export default function LandingPageView({ lang, setLang, t }) {
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    if (user) {
      if (user.email === ADMIN_EMAIL) {
        navigate('/admin');
      } else {
        navigate('/home');
      }
    }
  }, [user, navigate]);

  const handleQuickBook = () => {
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans select-none ">
      <Navbar
        lang={lang}
        setLang={setLang}
        t={t}
      />
      <Hero 
        lang={lang} 
        t={t} 
        handleQuickBook={handleQuickBook} 
      />
      <AboutUs 
        lang={lang} 
        t={t} 
      />
      <Services 
        lang={lang} 
        t={t} 
        handleQuickBook={handleQuickBook} 
      />
      <Features 
        lang={lang} 
        t={t} 
      />
      <Footer 
        lang={lang} 
        t={t} 
      />
    </div>
  );
}
