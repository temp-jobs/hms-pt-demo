import dayjs from 'dayjs';
import type { Medicine, InventoryItem, Bed, Bill } from '@/types';

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
};

export const formatDate = (date: string): string => {
  return dayjs(date).format('DD MMM YYYY');
};

export const formatDateTime = (date: string, time?: string): string => {
  if (time) return `${formatDate(date)} at ${time}`;
  return dayjs(date).format('DD MMM YYYY, hh:mm A');
};

export const generateId = (prefix: string): string => {
  const num = Math.floor(Math.random() * 9000) + 1000;
  return `${prefix}${num}`;
};

export const getInitials = (firstName: string, lastName: string): string => {
  return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
};

export const getMedicineStatus = (medicine: Medicine): Medicine['status'] => {
  if (dayjs(medicine.expiryDate).isBefore(dayjs())) return 'Expired';
  if (medicine.stock === 0) return 'Out of Stock';
  if (medicine.stock <= medicine.minStock) return 'Low Stock';
  return 'In Stock';
};

export const getInventoryStatus = (item: InventoryItem): InventoryItem['status'] => {
  if (item.quantity === 0) return 'Out of Stock';
  if (item.quantity <= item.minQuantity) return 'Low Stock';
  return 'In Stock';
};

export const calculateBillTotal = (
  consultation: number,
  lab: number,
  medicine: number,
  room: number,
  discount = 0,
  taxRate = 0.18
): { subtotal: number; tax: number; total: number } => {
  const subtotal = consultation + lab + medicine + room - discount;
  const tax = Math.round(subtotal * taxRate);
  const total = subtotal + tax;
  return { subtotal, tax, total };
};

export const getBedOccupancyRate = (beds: Bed[]): number => {
  const occupied = beds.filter((b) => b.status === 'Occupied').length;
  return beds.length > 0 ? Math.round((occupied / beds.length) * 100) : 0;
};

export const exportToCSV = (data: Record<string, unknown>[], filename: string): void => {
  if (data.length === 0) return;
  const headers = Object.keys(data[0]);
  const csvContent = [
    headers.join(','),
    ...data.map((row) =>
      headers.map((h) => `"${String(row[h] ?? '').replace(/"/g, '""')}"`).join(',')
    ),
  ].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${filename}.csv`;
  a.click();
  URL.revokeObjectURL(url);
};

export const getStatusColor = (status: string): 'success' | 'warning' | 'error' | 'info' | 'default' => {
  const map: Record<string, 'success' | 'warning' | 'error' | 'info' | 'default'> = {
    Active: 'success',
    Available: 'success',
    Paid: 'success',
    Completed: 'success',
    Confirmed: 'success',
    'In Stock': 'success',
    Scheduled: 'info',
    Pending: 'warning',
    'Low Stock': 'warning',
    Partial: 'warning',
    'In Progress': 'info',
    Admitted: 'info',
    Busy: 'warning',
    Critical: 'error',
    Overdue: 'error',
    Cancelled: 'default',
    Discharged: 'default',
    'Out of Stock': 'error',
    Expired: 'error',
    'On Leave': 'default',
    'In Surgery': 'warning',
    'No Show': 'error',
    Maintenance: 'warning',
    Reserved: 'info',
    Deceased: 'default',
  };
  return map[status] ?? 'default';
};

export const getTodayAppointments = <T extends { date: string }>(appointments: T[]): T[] => {
  const today = dayjs().format('YYYY-MM-DD');
  return appointments.filter((a) => a.date === today);
};

export const getPendingBills = (bills: Bill[]): Bill[] => {
  return bills.filter((b) => b.status === 'Pending' || b.status === 'Overdue' || b.status === 'Partial');
};
