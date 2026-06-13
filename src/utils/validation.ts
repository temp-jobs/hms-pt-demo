import * as Yup from 'yup';
import { GENDERS, BLOOD_GROUPS, DEPARTMENTS, TIME_SLOTS } from '@/constants';

export const patientSchema = Yup.object({
  firstName: Yup.string().required('First name is required').min(2, 'Minimum 2 characters'),
  lastName: Yup.string().required('Last name is required').min(2, 'Minimum 2 characters'),
  age: Yup.number().required('Age is required').min(0, 'Invalid age').max(150, 'Invalid age'),
  gender: Yup.string().oneOf([...GENDERS]).required('Gender is required'),
  bloodGroup: Yup.string().oneOf([...BLOOD_GROUPS]).required('Blood group is required'),
  phone: Yup.string().required('Phone is required').matches(/^[6-9]\d{9}$/, 'Invalid phone number'),
  email: Yup.string().email('Invalid email').required('Email is required'),
  address: Yup.string().required('Address is required').min(10, 'Minimum 10 characters'),
  emergencyContact: Yup.string().required('Emergency contact is required').matches(/^[6-9]\d{9}$/, 'Invalid phone number'),
  medicalNotes: Yup.string(),
});

export const doctorSchema = Yup.object({
  firstName: Yup.string().required('First name is required'),
  lastName: Yup.string().required('Last name is required'),
  specialization: Yup.string().required('Specialization is required'),
  department: Yup.string().oneOf([...DEPARTMENTS]).required('Department is required'),
  phone: Yup.string().required('Phone is required').matches(/^[6-9]\d{9}$/, 'Invalid phone number'),
  email: Yup.string().email('Invalid email').required('Email is required'),
  consultationFee: Yup.number().required('Fee is required').min(100, 'Minimum fee is 100'),
  experience: Yup.number().required('Experience is required').min(0).max(50),
  qualification: Yup.string().required('Qualification is required'),
});

export const appointmentSchema = Yup.object({
  patientId: Yup.string().required('Patient is required'),
  doctorId: Yup.string().required('Doctor is required'),
  date: Yup.string().required('Date is required'),
  time: Yup.string().oneOf([...TIME_SLOTS]).required('Time is required'),
  department: Yup.string().required('Department is required'),
  remarks: Yup.string(),
});

export const billSchema = Yup.object({
  patientId: Yup.string().required('Patient is required'),
  consultationCharges: Yup.number().min(0).required('Required'),
  labCharges: Yup.number().min(0).required('Required'),
  medicineCharges: Yup.number().min(0).required('Required'),
  roomCharges: Yup.number().min(0).required('Required'),
  discount: Yup.number().min(0).default(0),
});
