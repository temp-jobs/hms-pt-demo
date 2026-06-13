import { create } from 'zustand';
import type { Patient, Doctor, Appointment, Bill } from '@/types';
import {
  patients as initialPatients,
  doctors as initialDoctors,
  appointments as initialAppointments,
  bills as initialBills,
  notifications as initialNotifications,
} from '@/data';

interface HMSStore {
  patients: Patient[];
  doctors: Doctor[];
  appointments: Appointment[];
  bills: Bill[];
  notifications: typeof initialNotifications;
  searchQuery: string;

  addPatient: (patient: Patient) => void;
  updatePatient: (id: string, patient: Partial<Patient>) => void;
  addDoctor: (doctor: Doctor) => void;
  addAppointment: (appointment: Appointment) => void;
  addBill: (bill: Bill) => void;
  setSearchQuery: (query: string) => void;
  markNotificationRead: (id: string) => void;
}

export const useHMSStore = create<HMSStore>((set) => ({
  patients: initialPatients,
  doctors: initialDoctors,
  appointments: initialAppointments,
  bills: initialBills,
  notifications: initialNotifications,
  searchQuery: '',

  addPatient: (patient) =>
    set((state) => ({ patients: [patient, ...state.patients] })),

  updatePatient: (id, updates) =>
    set((state) => ({
      patients: state.patients.map((p) =>
        p.id === id ? { ...p, ...updates } : p
      ),
    })),

  addDoctor: (doctor) =>
    set((state) => ({ doctors: [doctor, ...state.doctors] })),

  addAppointment: (appointment) =>
    set((state) => ({ appointments: [appointment, ...state.appointments] })),

  addBill: (bill) =>
    set((state) => ({ bills: [bill, ...state.bills] })),

  setSearchQuery: (query) => set({ searchQuery: query }),

  markNotificationRead: (id) =>
    set((state) => ({
      notifications: state.notifications.map((n) =>
        n.id === id ? { ...n, read: true } : n
      ),
    })),
}));
