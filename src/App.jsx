import React, { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import LandingPageView from './components/LandingPageView'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import HomePage from './pages/HomePage'
import AdminDashboard from './pages/AdminDashboard'
import NotFound from './pages/NotFound'
import ProtectedRoute from './components/auth/ProtectedRoute'
import AdminRoute from './components/auth/AdminRoute'
import './App.css'
import { translations } from './translations'

export default function App() {
  const [lang, setLang] = useState('ar')
  const [theme, setTheme] = useState('dark')

  const t = (key) => translations[lang][key] || key

  useEffect(() => {
    document.documentElement.dir = 'ltr'
    document.body.dir = lang === 'ar' ? 'rtl' : 'ltr'
    document.documentElement.lang = lang
    document.title = t('clinicTitle')
  }, [lang])

  useEffect(() => {
    if (theme === 'light') {
      document.documentElement.classList.add('light')
    } else {
      document.documentElement.classList.remove('light')
    }
  }, [theme])

  const sharedProps = { lang, setLang, t, theme, setTheme }

  return (
    <BrowserRouter>
      <div className="min-h-screen transition-colors duration-300">
        <AnimatePresence mode="wait">
          <Routes>
            <Route
              path="/"
              element={
                <motion.div
                  key="landing"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <LandingPageView {...sharedProps} />
                </motion.div>
              }
            />
            <Route path="/login" element={<LoginPage {...sharedProps} />} />
            <Route path="/register" element={<RegisterPage {...sharedProps} />} />
            <Route
              path="/home"
              element={
                <ProtectedRoute>
                  <HomePage {...sharedProps} />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin"
              element={
                <AdminRoute>
                  <AdminDashboard {...sharedProps} />
                </AdminRoute>
              }
            />
            <Route path="*" element={<NotFound {...sharedProps} />} />
          </Routes>
        </AnimatePresence>
      </div>
    </BrowserRouter>
  )
}
