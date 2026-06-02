import {
  collection,
  addDoc,
  getDocs,
  getDoc,
  doc,
  setDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  onSnapshot,
  serverTimestamp,
  Timestamp,
} from 'firebase/firestore';
import { db } from '../firebase/config';

// ─── PATIENTS ──────────────────────────────────────────────────────────────

export async function getAllPatients() {
  const snap = await getDocs(collection(db, 'patients'));
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export function subscribeToAllPatients(callback) {
  return onSnapshot(collection(db, 'patients'), (snap) => {
    const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    callback(list);
  });
}

export async function addPatient(patientData) {
  const ref = await addDoc(collection(db, 'patients'), {
    ...patientData,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  return ref.id;
}

export async function updatePatient(patientId, data) {
  await updateDoc(doc(db, 'patients', patientId), {
    ...data,
    updatedAt: serverTimestamp(),
  });
}

export async function deletePatient(patientId) {
  await deleteDoc(doc(db, 'patients', patientId));
}

export async function searchPatients(term) {
  const snap = await getDocs(collection(db, 'patients'));
  const lower = term.toLowerCase();
  return snap.docs
    .map((d) => ({ id: d.id, ...d.data() }))
    .filter(
      (p) =>
        (p.name || '').toLowerCase().includes(lower) ||
        (p.phone || '').includes(term) ||
        (p.email || '').toLowerCase().includes(lower)
    );
}

// ─── MEDICAL HISTORY ───────────────────────────────────────────────────────

export async function getMedicalHistory(patientId) {
  const q = query(
    collection(db, 'medicalHistory'),
    where('patientId', '==', patientId),
    orderBy('visitDate', 'desc')
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export function subscribeToMedicalHistory(patientId, callback) {
  const q = query(
    collection(db, 'medicalHistory'),
    where('patientId', '==', patientId),
    orderBy('visitDate', 'desc')
  );
  return onSnapshot(q, (snap) => {
    const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    callback(list);
  });
}

export async function addMedicalRecord(patientId, record) {
  const ref = await addDoc(collection(db, 'medicalHistory'), {
    patientId,
    ...record,
    createdAt: serverTimestamp(),
  });
  return ref.id;
}

// ─── ALL APPOINTMENTS (admin view) ─────────────────────────────────────────

export function subscribeToAllAppointments(callback) {
  const q = query(
    collection(db, 'appointments'),
    orderBy('date', 'asc')
  );
  return onSnapshot(q, (snap) => {
    const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    // Sort by time client-side to avoid composite index requirement
    list.sort((a, b) => a.time.localeCompare(b.time));
    callback(list);
  });
}

export async function createAdminAppointment(appointmentData) {
  const ref = await addDoc(collection(db, 'appointments'), {
    ...appointmentData,
    status: 'pending',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  return ref.id;
}

export async function updateAppointment(appointmentId, data) {
  await updateDoc(doc(db, 'appointments', appointmentId), {
    ...data,
    updatedAt: serverTimestamp(),
  });
}

export async function cancelAppointment(appointmentId) {
  await updateDoc(doc(db, 'appointments', appointmentId), {
    status: 'cancelled',
    updatedAt: serverTimestamp(),
  });
}

export async function approveAppointment(appointmentId) {
  await updateDoc(doc(db, 'appointments', appointmentId), {
    status: 'confirmed',
    updatedAt: serverTimestamp(),
  });
}

export async function rejectAppointment(appointmentId) {
  await updateDoc(doc(db, 'appointments', appointmentId), {
    status: 'rejected',
    updatedAt: serverTimestamp(),
  });
}

export async function deleteAppointmentAdmin(appointmentId) {
  await deleteDoc(doc(db, 'appointments', appointmentId));
}

// ─── USERS ───────────────────────────────────────────────────────────────

export async function getAllUsers() {
  const snap = await getDocs(collection(db, 'users'));
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export function subscribeToAllUsers(callback) {
  return onSnapshot(collection(db, 'users'), (snap) => {
    const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    callback(list);
  });
}

// ─── STATS ─────────────────────────────────────────────────────────────────

export async function getDashboardStats() {
  const [patientsSnap, appointmentsSnap, usersSnap] = await Promise.all([
    getDocs(collection(db, 'patients')),
    getDocs(collection(db, 'appointments')),
    getDocs(collection(db, 'users')),
  ]);

  const today = new Date().toISOString().split('T')[0];
  const appointments = appointmentsSnap.docs.map((d) => d.data());

  return {
    totalPatients: patientsSnap.size,
    totalAppointments: appointmentsSnap.size,
    totalUsers: usersSnap.size,
    todayAppointments: appointments.filter((a) => a.date === today).length,
    confirmedAppointments: appointments.filter((a) => a.status === 'confirmed').length,
    cancelledAppointments: appointments.filter((a) => a.status === 'cancelled').length,
  };
}

export function subscribeToDashboardStats(callback) {
  const patientsUnsub = onSnapshot(collection(db, 'patients'), (patientsSnap) => {
    const appointmentsUnsub = onSnapshot(collection(db, 'appointments'), (appointmentsSnap) => {
      const usersUnsub = onSnapshot(collection(db, 'users'), (usersSnap) => {
        const today = new Date().toISOString().split('T')[0];
        const appointments = appointmentsSnap.docs.map((d) => d.data());

        const stats = {
          totalPatients: patientsSnap.size,
          totalAppointments: appointmentsSnap.size,
          totalUsers: usersSnap.size,
          todayAppointments: appointments.filter((a) => a.date === today).length,
          confirmedAppointments: appointments.filter((a) => a.status === 'confirmed').length,
          cancelledAppointments: appointments.filter((a) => a.status === 'cancelled').length,
        };
        callback(stats);
      });
      return usersUnsub;
    });
    return appointmentsUnsub;
  });
  return () => patientsUnsub();
}
