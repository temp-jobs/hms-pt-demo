'use client';

import { useMemo, useState } from 'react';
import {
  Box, Button, Dialog, DialogTitle, DialogContent, DialogActions,
  Typography, Grid, Divider, IconButton, Table, TableBody, TableCell, TableHead, TableRow,
} from '@mui/material';
import { Plus, Eye, X, Receipt } from 'lucide-react';
import { Formik, Form } from 'formik';
import toast from 'react-hot-toast';
import type { MRT_ColumnDef } from 'material-react-table';
import PageHeader from '@/components/layout/PageHeader';
import DataTable from '@/components/tables/DataTable';
import StatusChip from '@/components/common/StatusChip';
import FormTextField from '@/components/forms/FormTextField';
import FormSelect from '@/components/forms/FormSelect';
import { useHMSStore } from '@/store';
import { billSchema } from '@/utils/validation';
import { formatDate, formatCurrency, calculateBillTotal, generateId } from '@/utils/helpers';
import { COLORS, TAX_RATE } from '@/constants';
import type { Bill } from '@/types';

const billInitialValues = {
  patientId: '',
  consultationCharges: 0,
  labCharges: 0,
  medicineCharges: 0,
  roomCharges: 0,
  discount: 0,
};

export default function BillingPage() {
  const { bills, patients, addBill } = useHMSStore();
  const [selectedBill, setSelectedBill] = useState<Bill | null>(null);
  const [generateOpen, setGenerateOpen] = useState(false);

  const columns = useMemo<MRT_ColumnDef<Bill>[]>(() => [
    { accessorKey: 'invoiceNumber', header: 'Invoice #', size: 130 },
    { accessorKey: 'patientName', header: 'Patient', size: 160 },
    { accessorKey: 'date', header: 'Date', size: 110, Cell: ({ cell }) => formatDate(cell.getValue<string>()) },
    { accessorKey: 'dueDate', header: 'Due Date', size: 110, Cell: ({ cell }) => formatDate(cell.getValue<string>()) },
    { accessorKey: 'totalAmount', header: 'Amount', size: 120, Cell: ({ cell }) => formatCurrency(cell.getValue<number>()) },
    { accessorKey: 'status', header: 'Status', size: 100, Cell: ({ cell }) => <StatusChip status={cell.getValue<string>()} /> },
  ], []);

  const handleGenerateBill = (values: typeof billInitialValues) => {
    const patient = patients.find((p) => p.id === values.patientId);
    if (!patient) return;

    const { subtotal, tax, total } = calculateBillTotal(
      Number(values.consultationCharges),
      Number(values.labCharges),
      Number(values.medicineCharges),
      Number(values.roomCharges),
      Number(values.discount),
      TAX_RATE
    );

    const bill: Bill = {
      id: generateId('BIL'),
      invoiceNumber: `INV-2025-${String(bills.length + 1001).padStart(4, '0')}`,
      patientId: patient.id,
      patientName: `${patient.firstName} ${patient.lastName}`,
      date: new Date().toISOString().split('T')[0],
      dueDate: new Date(Date.now() + 15 * 86400000).toISOString().split('T')[0],
      consultationCharges: Number(values.consultationCharges),
      labCharges: Number(values.labCharges),
      medicineCharges: Number(values.medicineCharges),
      roomCharges: Number(values.roomCharges),
      items: [
        { description: 'Consultation', quantity: 1, rate: Number(values.consultationCharges), amount: Number(values.consultationCharges) },
        { description: 'Lab Charges', quantity: 1, rate: Number(values.labCharges), amount: Number(values.labCharges) },
        { description: 'Medicines', quantity: 1, rate: Number(values.medicineCharges), amount: Number(values.medicineCharges) },
        { description: 'Room Charges', quantity: 1, rate: Number(values.roomCharges), amount: Number(values.roomCharges) },
      ].filter((i) => i.amount > 0),
      subtotal,
      tax,
      discount: Number(values.discount),
      totalAmount: total,
      status: 'Pending',
    };

    addBill(bill);
    toast.success('Invoice generated successfully!');
    setGenerateOpen(false);
  };

  return (
    <Box>
      <PageHeader
        title="Billing"
        subtitle="Manage invoices, payments, and billing records"
        breadcrumbs={[{ label: 'Billing' }]}
        action={{ label: 'Generate Invoice', onClick: () => setGenerateOpen(true), icon: <Plus size={16} /> }}
      />
      <DataTable
        columns={columns}
        data={bills}
        enableRowActions
        renderRowActions={({ row }) => (
          <IconButton size="small" onClick={() => setSelectedBill(row.original)}>
            <Eye size={16} />
          </IconButton>
        )}
      />

      {/* Invoice Detail Dialog */}
      <Dialog open={Boolean(selectedBill)} onClose={() => setSelectedBill(null)} maxWidth="md" fullWidth>
        {selectedBill && (
          <>
            <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Receipt size={20} color={COLORS.primary} />
                <Typography variant="h6" sx={{ fontWeight: 600 }}>Invoice {selectedBill.invoiceNumber}</Typography>
              </Box>
              <IconButton size="small" onClick={() => setSelectedBill(null)}><X size={18} /></IconButton>
            </DialogTitle>
            <DialogContent>
              <Grid container spacing={2} sx={{ mb: 2 }}>
                <Grid size={{ xs: 6 }}>
                  <Typography variant="caption" color="text.secondary">Patient</Typography>
                  <Typography variant="body1" sx={{ fontWeight: 500 }}>{selectedBill.patientName}</Typography>
                </Grid>
                <Grid size={{ xs: 6 }}>
                  <Typography variant="caption" color="text.secondary">Status</Typography>
                  <Box sx={{ mt: 0.5 }}><StatusChip status={selectedBill.status} /></Box>
                </Grid>
                <Grid size={{ xs: 6 }}>
                  <Typography variant="caption" color="text.secondary">Invoice Date</Typography>
                  <Typography variant="body1">{formatDate(selectedBill.date)}</Typography>
                </Grid>
                <Grid size={{ xs: 6 }}>
                  <Typography variant="caption" color="text.secondary">Due Date</Typography>
                  <Typography variant="body1">{formatDate(selectedBill.dueDate)}</Typography>
                </Grid>
              </Grid>
              <Divider sx={{ my: 2 }} />
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell sx={{ fontWeight: 600 }}>Description</TableCell>
                    <TableCell align="right" sx={{ fontWeight: 600 }}>Qty</TableCell>
                    <TableCell align="right" sx={{ fontWeight: 600 }}>Rate</TableCell>
                    <TableCell align="right" sx={{ fontWeight: 600 }}>Amount</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {selectedBill.items.map((item, i) => (
                    <TableRow key={i}>
                      <TableCell>{item.description}</TableCell>
                      <TableCell align="right">{item.quantity}</TableCell>
                      <TableCell align="right">{formatCurrency(item.rate)}</TableCell>
                      <TableCell align="right">{formatCurrency(item.amount)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              <Box sx={{ mt: 2, textAlign: 'right' }}>
                {selectedBill.discount > 0 && (
                  <Typography variant="body2" color="text.secondary">Discount: -{formatCurrency(selectedBill.discount)}</Typography>
                )}
                <Typography variant="body2">Subtotal: {formatCurrency(selectedBill.subtotal)}</Typography>
                <Typography variant="body2">Tax (18% GST): {formatCurrency(selectedBill.tax)}</Typography>
                <Typography variant="h6" sx={{ fontWeight: 700, color: COLORS.primary, mt: 1 }}>
                  Grand Total: {formatCurrency(selectedBill.totalAmount)}
                </Typography>
              </Box>
            </DialogContent>
            <DialogActions sx={{ px: 3, pb: 2 }}>
              <Button onClick={() => setSelectedBill(null)}>Close</Button>
              <Button variant="contained">Print Invoice</Button>
            </DialogActions>
          </>
        )}
      </Dialog>

      {/* Generate Invoice Dialog */}
      <Dialog open={generateOpen} onClose={() => setGenerateOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ fontWeight: 600 }}>Generate Invoice</DialogTitle>
        <DialogContent>
          <Formik initialValues={billInitialValues} validationSchema={billSchema} onSubmit={handleGenerateBill}>
            {({ isSubmitting }) => (
              <Form>
                <Grid container spacing={2} sx={{ mt: 0.5 }}>
                  <Grid size={{ xs: 12 }}>
                    <FormSelect
                      name="patientId"
                      label="Patient"
                      options={patients.map((p) => ({ value: p.id, label: `${p.firstName} ${p.lastName}` }))}
                      required
                    />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}><FormTextField name="consultationCharges" label="Consultation Charges" type="number" required /></Grid>
                  <Grid size={{ xs: 12, sm: 6 }}><FormTextField name="labCharges" label="Lab Charges" type="number" required /></Grid>
                  <Grid size={{ xs: 12, sm: 6 }}><FormTextField name="medicineCharges" label="Medicine Charges" type="number" required /></Grid>
                  <Grid size={{ xs: 12, sm: 6 }}><FormTextField name="roomCharges" label="Room Charges" type="number" required /></Grid>
                  <Grid size={{ xs: 12, sm: 6 }}><FormTextField name="discount" label="Discount" type="number" /></Grid>
                  <Grid size={{ xs: 12 }}>
                    <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
                      <Button onClick={() => setGenerateOpen(false)}>Cancel</Button>
                      <Button type="submit" variant="contained" disabled={isSubmitting}>Generate</Button>
                    </Box>
                  </Grid>
                </Grid>
              </Form>
            )}
          </Formik>
        </DialogContent>
      </Dialog>
    </Box>
  );
}
