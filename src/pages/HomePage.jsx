import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { useState, useEffect } from 'react';
import { createAppointment, subscribeToUserAppointments, getBookedTimeSlots } from '../services/appointmentService';
import { getMedicalHistory, addMedicalRecord } from '../services/adminService';
import { updateUserProfile, getUserProfile } from '../services/authService';

export default function HomePage({ t, lang, setLang }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const displayName = user?.displayName || user?.email?.split('@')[0] || t('homeGuest');
  
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [bookingData, setBookingData] = useState({
    date: '',
    time: '',
    reason: ''
  });
  const [appointments, setAppointments] = useState([]);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [medicalHistory, setMedicalHistory] = useState([]);
  const [showAddRecord, setShowAddRecord] = useState(false);
  const [record, setRecord] = useState({ visitDate: '', diagnosis: '', treatment: '', prescription: '', notes: '' });
  const [savingRecord, setSavingRecord] = useState(false);
  const [showEditProfile, setShowEditProfile] = useState(false);
  const [profileData, setProfileData] = useState({ firstName: '', lastName: '', phone: '' });
  const [savingProfile, setSavingProfile] = useState(false);
  const [bookedTimeSlots, setBookedTimeSlots] = useState([]);

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  useEffect(() => {
    if (user) {
      const unsubscribe = subscribeToUserAppointments(user.uid, (data) => {
        setAppointments(data);
      });

      // Load medical history for current user (using user.uid as patientId)
      getMedicalHistory(user.uid).then(history => {
        setMedicalHistory(history);
      }).catch(() => {
        setMedicalHistory([]);
      });

      // Load user profile from Firestore
      getUserProfile(user.uid).then(profile => {
        if (profile) {
          setProfileData({
            firstName: profile.firstName || user?.displayName?.split(' ')[0] || '',
            lastName: profile.lastName || user?.displayName?.split(' ').slice(1).join(' ') || '',
            phone: profile.phone || ''
          });
        } else {
          setProfileData({
            firstName: user?.displayName?.split(' ')[0] || '',
            lastName: user?.displayName?.split(' ').slice(1).join(' ') || '',
            phone: user?.phoneNumber || ''
          });
        }
      }).catch(() => {
        setProfileData({
          firstName: user?.displayName?.split(' ')[0] || '',
          lastName: user?.displayName?.split(' ').slice(1).join(' ') || '',
          phone: user?.phoneNumber || ''
        });
      });

      return () => unsubscribe();
    }
  }, [user]);

  useEffect(() => {
    if (bookingData.date) {
      getBookedTimeSlots(bookingData.date).then(slots => {
        setBookedTimeSlots(slots);
      }).catch(() => {
        setBookedTimeSlots([]);
      });
    } else {
      setBookedTimeSlots([]);
    }
  }, [bookingData.date]);

  const handleBookingSubmit = async (e) => {
    e.preventDefault();

    if (!bookingData.date || !bookingData.time || !bookingData.reason) {
      setMessage(t('appointmentFailed'));
      return;
    }

    setLoading(true);

    try {
      await createAppointment(user.uid, bookingData, displayName);
      setBookingData({ date: '', time: '', reason: '' });
      setShowBookingForm(false);
      setMessage(t('appointmentSuccess'));

      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      console.error('Error creating appointment:', error);
      if (error.message === 'Time slot already booked') {
        setMessage(t('timeSlotBooked'));
      } else {
        setMessage(t('appointmentFailed'));
      }
    } finally {
      setLoading(false);
    }
  };

  const handleAddRecord = async (e) => {
    e.preventDefault();
    if (!record.visitDate || !record.diagnosis) return;
    setSavingRecord(true);
    try {
      await addMedicalRecord(user.uid, record);
      setRecord({ visitDate: '', diagnosis: '', treatment: '', prescription: '', notes: '' });
      setShowAddRecord(false);
      setMessage(t('recordAdded'));
      // Reload medical history
      const history = await getMedicalHistory(user.uid);
      setMedicalHistory(history);
      setTimeout(() => setMessage(''), 3000);
    } catch {
      setMessage(t('recordAddFailed'));
    } finally {
      setSavingRecord(false);
    }
  };

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    setSavingProfile(true);
    try {
      const displayName = `${profileData.firstName} ${profileData.lastName}`.trim();
      await updateUserProfile(user.uid, {
        firstName: profileData.firstName,
        lastName: profileData.lastName,
        phone: profileData.phone,
        displayName,
      });
      setMessage(t('profileUpdated'));
      setShowEditProfile(false);
      setTimeout(() => setMessage(''), 3000);
    } catch {
      setMessage(t('profileUpdateFailed'));
    } finally {
      setSavingProfile(false);
    }
  };

  const downloadPrescription = (record) => {
    // Create a simple text content for the prescription
    const content = `
      Prescription - ${t('medicalHistory')}
      ================================
      ${t('name')}: ${displayName}
      ${t('visitDate')}: ${record.visitDate}
      ${t('diagnosis')}: ${record.diagnosis || 'N/A'}
      ${t('treatment')}: ${record.treatment || 'N/A'}
      ${t('prescription')}: ${record.prescription || 'N/A'}
      ${t('notes')}: ${record.notes || 'N/A'}
    `;

    // Create a blob and download
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `prescription-${record.visitDate}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="sticky top-0 z-40 bg-slate-950/80 backdrop-blur-md border-b border-slate-900/80 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 shrink-0 rounded-xl bg-teal-500 flex items-center justify-center text-slate-950 shadow-md shadow-teal-500/25">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <span className="font-extrabold text-sm md:text-base truncate">{t('userDashboard')}</span>
          </div>

          <div className="flex items-center gap-2 md:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}
              className="px-3 py-1.5 bg-slate-900 border border-slate-800 text-teal-400 rounded-xl text-xs font-bold transition cursor-pointer"
            >
              {t('langToggleLabel')}
            </button>
            <Link
              to="/admin"
              className="hidden sm:inline-flex px-3 py-1.5 bg-teal-500/10 border border-teal-500/30 text-teal-400 hover:bg-teal-500/20 rounded-xl text-xs font-bold transition"
            >
              {t('adminDashboard')}
            </Link>
            <Link
              to="/"
              className="hidden sm:inline-flex px-3 py-1.5 bg-slate-900 border border-slate-800 text-slate-300 hover:text-teal-400 rounded-xl text-xs font-bold transition"
            >
              {t('backToWebsite')}
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="px-3 py-1.5 bg-red-500/10 border border-red-500/30 text-red-400 hover:bg-red-500/20 rounded-xl text-xs font-bold transition cursor-pointer"
            >
              {t('logout')}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-8 md:py-12">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <p className="text-teal-400 text-sm font-semibold mb-2">{t('welcomeBack')}</p>
          <h1 className="text-2xl md:text-3xl font-extrabold text-slate-100 mb-2">
            {displayName}
          </h1>
          <p className="text-slate-400 text-sm md:text-base mb-8">{t('homeSubtitle')}</p>

          {message && (
            <div className={`mb-6 p-4 rounded-xl ${message === t('appointmentSuccess') ? 'bg-emerald-500/10 border border-emerald-500/30 text-emerald-400' : 'bg-red-500/10 border border-red-500/30 text-red-400'}`}>
              {message}
            </div>
          )}

          <div className="grid md:grid-cols-2 gap-6">
            <div className="glass-panel rounded-2xl p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-slate-200">{t('myProfile')}</h2>
                <button
                  onClick={() => setShowEditProfile(!showEditProfile)}
                  className="px-3 py-1.5 bg-teal-500/10 hover:bg-teal-500/20 text-teal-400 rounded-xl text-xs font-semibold transition cursor-pointer"
                >
                  {showEditProfile ? t('cancel') : t('editProfile')}
                </button>
              </div>

              {showEditProfile ? (
                <form onSubmit={handleProfileUpdate} className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-slate-300 mb-2">{t('firstName')}</label>
                    <input
                      value={profileData.firstName}
                      onChange={(e) => setProfileData({...profileData, firstName: e.target.value})}
                      className="w-full px-4 py-3 bg-slate-900 border border-slate-800 rounded-xl text-slate-100 focus:border-teal-500 focus:outline-none"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-300 mb-2">{t('lastName')}</label>
                    <input
                      value={profileData.lastName}
                      onChange={(e) => setProfileData({...profileData, lastName: e.target.value})}
                      className="w-full px-4 py-3 bg-slate-900 border border-slate-800 rounded-xl text-slate-100 focus:border-teal-500 focus:outline-none"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-300 mb-2">{t('phone')}</label>
                    <input
                      value={profileData.phone}
                      onChange={(e) => setProfileData({...profileData, phone: e.target.value})}
                      className="w-full px-4 py-3 bg-slate-900 border border-slate-800 rounded-xl text-slate-100 focus:border-teal-500 focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={savingProfile}
                    className="w-full py-3 bg-teal-500 hover:bg-teal-600 disabled:bg-teal-500/50 disabled:cursor-not-allowed text-slate-950 font-bold rounded-xl transition cursor-pointer"
                  >
                    {savingProfile ? t('saving') : t('save')}
                  </button>
                </form>
              ) : (
                <div className="space-y-3">
                  <div>
                    <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider mb-1">{t('name')}</p>
                    <p className="text-slate-300">{displayName}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider mb-1">{t('email')}</p>
                    <p className="text-slate-300">{user?.email || '—'}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider mb-1">{t('phone')}</p>
                    <p className="text-slate-300">{profileData.phone || '—'}</p>
                  </div>
                </div>
              )}
            </div>

            <div className="glass-panel rounded-2xl p-6">
              <h2 className="text-lg font-bold text-slate-200 mb-4">{t('bookAppointment')}</h2>
              
              {!showBookingForm ? (
                <button
                  type="button"
                  onClick={() => setShowBookingForm(true)}
                  className="w-full py-3 bg-teal-500 hover:bg-teal-600 text-slate-950 font-bold rounded-xl transition cursor-pointer"
                >
                  {t('bookAppointment')}
                </button>
              ) : (
                <form onSubmit={handleBookingSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-slate-300 mb-2">{t('selectDate')}</label>
                    <input
                      type="date"
                      value={bookingData.date}
                      onChange={(e) => setBookingData({...bookingData, date: e.target.value})}
                      className="w-full px-4 py-3 bg-slate-900 border border-slate-800 rounded-xl text-slate-100 focus:border-teal-500 focus:outline-none"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-300 mb-2">{t('selectTime')}</label>
                    <select
                      value={bookingData.time}
                      onChange={(e) => setBookingData({...bookingData, time: e.target.value})}
                      className="w-full px-4 py-3 bg-slate-900 border border-slate-800 rounded-xl text-slate-100 focus:border-teal-500 focus:outline-none"
                      required
                    >
                      <option value="">{t('selectTime')}</option>
                      <option value="14:00" disabled={bookedTimeSlots.includes('14:00')}>2:00 PM {bookedTimeSlots.includes('14:00') ? '(Booked)' : ''}</option>
                      <option value="15:00" disabled={bookedTimeSlots.includes('15:00')}>3:00 PM {bookedTimeSlots.includes('15:00') ? '(Booked)' : ''}</option>
                      <option value="16:00" disabled={bookedTimeSlots.includes('16:00')}>4:00 PM {bookedTimeSlots.includes('16:00') ? '(Booked)' : ''}</option>
                      <option value="17:00" disabled={bookedTimeSlots.includes('17:00')}>5:00 PM {bookedTimeSlots.includes('17:00') ? '(Booked)' : ''}</option>
                      <option value="18:00" disabled={bookedTimeSlots.includes('18:00')}>6:00 PM {bookedTimeSlots.includes('18:00') ? '(Booked)' : ''}</option>
                      <option value="19:00" disabled={bookedTimeSlots.includes('19:00')}>7:00 PM {bookedTimeSlots.includes('19:00') ? '(Booked)' : ''}</option>
                      <option value="20:00" disabled={bookedTimeSlots.includes('20:00')}>8:00 PM {bookedTimeSlots.includes('20:00') ? '(Booked)' : ''}</option>
                      <option value="21:00" disabled={bookedTimeSlots.includes('21:00')}>9:00 PM {bookedTimeSlots.includes('21:00') ? '(Booked)' : ''}</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-300 mb-2">{t('appointmentReason')}</label>
                    <textarea
                      value={bookingData.reason}
                      onChange={(e) => setBookingData({...bookingData, reason: e.target.value})}
                      className="w-full px-4 py-3 bg-slate-900 border border-slate-800 rounded-xl text-slate-100 focus:border-teal-500 focus:outline-none resize-none"
                      rows="3"
                      required
                    />
                  </div>
                  
                  <div className="flex gap-3">
                    <button
                      type="submit"
                      disabled={loading}
                      className="flex-1 py-3 bg-teal-500 hover:bg-teal-600 disabled:bg-teal-500/50 disabled:cursor-not-allowed text-slate-950 font-bold rounded-xl transition cursor-pointer"
                    >
                      {loading ? t('registering') : t('submitAppointment')}
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowBookingForm(false)}
                      disabled={loading}
                      className="flex-1 py-3 bg-slate-800 hover:bg-slate-700 disabled:bg-slate-700/50 disabled:cursor-not-allowed text-slate-300 font-bold rounded-xl transition cursor-pointer"
                    >
                      {t('cancel')}
                    </button>
                  </div>
                </form>
              )}
            </div>

            <div className="glass-panel rounded-2xl p-6">
              <h2 className="text-lg font-bold text-slate-200 mb-4">{t('myAppointments')}</h2>
              
              {appointments.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-slate-400">{t('noAppointments')}</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {appointments.map((appointment) => (
                    <div key={appointment.id} className="p-4 bg-slate-900/50 border border-slate-800 rounded-xl">
                      <div className="flex justify-between items-start mb-2">
                        <span className="text-teal-400 font-semibold">{appointment.date}</span>
                        <span className="text-xs px-2 py-1 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-full">
                          {appointment.status}
                        </span>
                      </div>
                      <p className="text-slate-300 text-sm mb-1">{appointment.time}</p>
                      <p className="text-slate-400 text-sm">{appointment.reason}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Medical History Section */}
          <div className="glass-panel rounded-2xl p-6 mt-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-slate-200">{t('medicalHistory')}</h2>
              <button
                onClick={() => setShowAddRecord(!showAddRecord)}
                className="px-4 py-2 bg-teal-500/10 hover:bg-teal-500/20 text-teal-400 rounded-xl text-sm font-semibold transition cursor-pointer"
              >
                {showAddRecord ? t('cancel') : t('addRecord')}
              </button>
            </div>

            {showAddRecord && (
              <form onSubmit={handleAddRecord} className="mb-6 p-4 bg-slate-900/50 border border-slate-800 rounded-xl space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-300 mb-2">{t('visitDate')}</label>
                  <input
                    type="date"
                    value={record.visitDate}
                    onChange={(e) => setRecord({...record, visitDate: e.target.value})}
                    className="w-full px-4 py-3 bg-slate-900 border border-slate-800 rounded-xl text-slate-100 focus:border-teal-500 focus:outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-300 mb-2">{t('diagnosis')}</label>
                  <input
                    value={record.diagnosis}
                    onChange={(e) => setRecord({...record, diagnosis: e.target.value})}
                    className="w-full px-4 py-3 bg-slate-900 border border-slate-800 rounded-xl text-slate-100 focus:border-teal-500 focus:outline-none"
                    placeholder={t('diagnosis')}
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-300 mb-2">{t('treatment')}</label>
                  <input
                    value={record.treatment}
                    onChange={(e) => setRecord({...record, treatment: e.target.value})}
                    className="w-full px-4 py-3 bg-slate-900 border border-slate-800 rounded-xl text-slate-100 focus:border-teal-500 focus:outline-none"
                    placeholder={t('treatment')}
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-300 mb-2">{t('prescription')}</label>
                  <input
                    value={record.prescription}
                    onChange={(e) => setRecord({...record, prescription: e.target.value})}
                    className="w-full px-4 py-3 bg-slate-900 border border-slate-800 rounded-xl text-slate-100 focus:border-teal-500 focus:outline-none"
                    placeholder={t('prescription')}
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-300 mb-2">{t('notes')}</label>
                  <textarea
                    value={record.notes}
                    onChange={(e) => setRecord({...record, notes: e.target.value})}
                    className="w-full px-4 py-3 bg-slate-900 border border-slate-800 rounded-xl text-slate-100 focus:border-teal-500 focus:outline-none resize-none"
                    rows="2"
                    placeholder={t('notes')}
                  />
                </div>
                <button
                  type="submit"
                  disabled={savingRecord}
                  className="w-full py-3 bg-teal-500 hover:bg-teal-600 disabled:bg-teal-500/50 disabled:cursor-not-allowed text-slate-950 font-bold rounded-xl transition cursor-pointer"
                >
                  {savingRecord ? t('saving') : t('addRecord')}
                </button>
              </form>
            )}

            {medicalHistory.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-slate-400">{t('noHistoryFound')}</p>
              </div>
            ) : (
              <div className="space-y-3">
                {medicalHistory.map((rec) => (
                  <div key={rec.id} className="p-4 bg-slate-900/50 border border-slate-800 rounded-xl">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-2 h-2 rounded-full bg-teal-400" />
                      <span className="text-teal-400 text-sm font-semibold">{rec.visitDate}</span>
                    </div>
                    {rec.diagnosis && (
                      <div className="mb-2">
                        <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider mb-0.5">{t('diagnosis')}</p>
                        <p className="text-slate-300 text-sm">{rec.diagnosis}</p>
                      </div>
                    )}
                    {rec.treatment && (
                      <div className="mb-2">
                        <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider mb-0.5">{t('treatment')}</p>
                        <p className="text-slate-300 text-sm">{rec.treatment}</p>
                      </div>
                    )}
                    {rec.prescription && (
                      <div className="mb-2">
                        <div className="flex items-center justify-between mb-0.5">
                          <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">{t('prescription')}</p>
                          <button
                            onClick={() => downloadPrescription(rec)}
                            className="text-xs text-teal-400 hover:text-teal-300 transition cursor-pointer"
                          >
                            {t('downloadPDF')}
                          </button>
                        </div>
                        <p className="text-slate-300 text-sm">{rec.prescription}</p>
                      </div>
                    )}
                    {rec.notes && (
                      <div>
                        <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider mb-0.5">{t('notes')}</p>
                        <p className="text-slate-400 text-sm">{rec.notes}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      </main>
    </div>
  );
}
