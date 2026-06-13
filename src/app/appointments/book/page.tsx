'use client';

import { Box, Card, CardContent, Grid, Button } from '@mui/material';
import { Formik, Form } from 'formik';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { ArrowLeft } from 'lucide-react';
import PageHeader from '@/components/layout/PageHeader';
import FormTextField from '@/components/forms/FormTextField';
import FormSelect from '@/components/forms/FormSelect';
import { useHMSStore } from '@/store';
import { appointmentSchema } from '@/utils/validation';
import { generateId } from '@/utils/helpers';
import { DEPARTMENTS, TIME_SLOTS } from '@/constants';
import type { Appointment } from '@/types';

const initialValues = {
  patientId: '',
  doctorId: '',
  date: '',
  time: '',
  department: '',
  remarks: '',
};

export default function BookAppointmentPage() {
  const router = useRouter();
  const { patients, doctors, addAppointment } = useHMSStore();

  const handleSubmit = (values: typeof initialValues) => {
    const patient = patients.find((p) => p.id === values.patientId);
    const doctor = doctors.find((d) => d.id === values.doctorId);
    if (!patient || !doctor) return;

    const appointment: Appointment = {
      id: generateId('APT'),
      patientId: patient.id,
      patientName: `${patient.firstName} ${patient.lastName}`,
      doctorId: doctor.id,
      doctorName: `${doctor.firstName} ${doctor.lastName}`,
      date: values.date,
      time: values.time,
      department: values.department,
      status: 'Scheduled',
      remarks: values.remarks,
    };
    addAppointment(appointment);
    toast.success('Appointment booked successfully!');
    router.push('/appointments');
  };

  return (
    <Box>
      <PageHeader
        title="Book Appointment"
        subtitle="Schedule a new patient appointment"
        breadcrumbs={[{ label: 'Appointments', href: '/appointments' }, { label: 'Book' }]}
        actions={<Button variant="outlined" startIcon={<ArrowLeft size={16} />} onClick={() => router.back()}>Back</Button>}
      />
      <Card>
        <CardContent sx={{ p: 3 }}>
          <Formik initialValues={initialValues} validationSchema={appointmentSchema} onSubmit={handleSubmit}>
            {({ isSubmitting, values, setFieldValue }) => (
              <Form>
                <Grid container spacing={2.5}>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <FormSelect
                      name="patientId"
                      label="Patient"
                      options={patients.map((p) => ({ value: p.id, label: `${p.firstName} ${p.lastName} (${p.id})` }))}
                      required
                    />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <FormSelect
                      name="doctorId"
                      label="Doctor"
                      options={doctors.map((d) => ({ value: d.id, label: `${d.firstName} ${d.lastName} - ${d.specialization}` }))}
                      required
                    />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 4 }}>
                    <FormTextField name="date" label="Date" type="date" required />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 4 }}>
                    <FormSelect name="time" label="Time Slot" options={TIME_SLOTS} required />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 4 }}>
                    <FormSelect name="department" label="Department" options={DEPARTMENTS} required />
                  </Grid>
                  <Grid size={{ xs: 12 }}>
                    <FormTextField name="remarks" label="Remarks" multiline rows={2} />
                  </Grid>
                  <Grid size={{ xs: 12 }}>
                    <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
                      <Button variant="outlined" onClick={() => router.back()}>Cancel</Button>
                      <Button type="submit" variant="contained" disabled={isSubmitting}>Book Appointment</Button>
                    </Box>
                  </Grid>
                </Grid>
              </Form>
            )}
          </Formik>
        </CardContent>
      </Card>
    </Box>
  );
}
