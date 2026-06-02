import {
  collection,
  addDoc,
  query,
  where,
  orderBy,
  onSnapshot,
  getDocs,
  doc,
  deleteDoc,
  updateDoc,
  serverTimestamp
} from 'firebase/firestore';
import { db } from '../firebase/config';

const APPOINTMENTS_COLLECTION = 'appointments';

export async function createAppointment(userId, appointmentData, userName) {
  // Check if the time slot is already booked for the same date
  const q = query(
    collection(db, APPOINTMENTS_COLLECTION),
    where('date', '==', appointmentData.date),
    where('time', '==', appointmentData.time),
    where('status', 'in', ['pending', 'confirmed'])
  );

  const querySnapshot = await getDocs(q);
  if (!querySnapshot.empty) {
    throw new Error('Time slot already booked');
  }

  const appointmentRef = await addDoc(collection(db, APPOINTMENTS_COLLECTION), {
    userId,
    userName,
    date: appointmentData.date,
    time: appointmentData.time,
    reason: appointmentData.reason,
    status: 'pending',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp()
  });

  return appointmentRef.id;
}

export async function getUserAppointments(userId) {
  const q = query(
    collection(db, APPOINTMENTS_COLLECTION),
    where('userId', '==', userId),
    orderBy('date', 'asc'),
    orderBy('time', 'asc')
  );
  
  const querySnapshot = await getDocs(q);
  const appointments = [];
  
  querySnapshot.forEach((doc) => {
    appointments.push({
      id: doc.id,
      ...doc.data()
    });
  });
  
  return appointments;
}

export function subscribeToUserAppointments(userId, callback) {
  const q = query(
    collection(db, APPOINTMENTS_COLLECTION),
    where('userId', '==', userId),
    orderBy('date', 'asc')
  );
  
  const unsubscribe = onSnapshot(q, (snapshot) => {
    const appointments = [];
    snapshot.forEach((doc) => {
      appointments.push({
        id: doc.id,
        ...doc.data()
      });
    });
    // Sort by time client-side to avoid composite index requirement
    appointments.sort((a, b) => a.time.localeCompare(b.time));
    callback(appointments);
  });
  
  return unsubscribe;
}

export async function deleteAppointment(appointmentId) {
  await deleteDoc(doc(db, APPOINTMENTS_COLLECTION, appointmentId));
}

export async function updateAppointmentStatus(appointmentId, status) {
  await updateDoc(doc(db, APPOINTMENTS_COLLECTION, appointmentId), {
    status,
    updatedAt: serverTimestamp()
  });
}

export async function getBookedTimeSlots(date) {
  const q = query(
    collection(db, APPOINTMENTS_COLLECTION),
    where('date', '==', date),
    where('status', 'in', ['pending', 'confirmed'])
  );

  const querySnapshot = await getDocs(q);
  const bookedSlots = [];
  querySnapshot.forEach((doc) => {
    const data = doc.data();
    if (data.time) {
      bookedSlots.push(data.time);
    }
  });

  return bookedSlots;
}
