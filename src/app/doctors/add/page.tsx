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
import { doctorSchema } from '@/utils/validation';
import { generateId } from '@/utils/helpers';
import { DEPARTMENTS } from '@/constants';
import type { Doctor } from '@/types';

const initialValues = {
  firstName: '',
  lastName: '',
  specialization: '',
  department: '',
  phone: '',
  email: '',
  consultationFee: '',
  experience: '',
  qualification: '',
};

export default function AddDoctorPage() {
  const router = useRouter();
  const { addDoctor } = useHMSStore();

  const handleSubmit = (values: typeof initialValues) => {
    const doctor: Doctor = {
      id: generateId('DOC'),
      firstName: `Dr. ${values.firstName}`,
      lastName: values.lastName,
      specialization: values.specialization,
      department: values.department,
      phone: values.phone,
      email: values.email,
      consultationFee: Number(values.consultationFee),
      experience: Number(values.experience),
      qualification: values.qualification,
      status: 'Available',
      availability: 'Mon-Sat, 9AM-5PM',
      schedule: [
        { day: 'Monday', startTime: '09:00 AM', endTime: '05:00 PM' },
        { day: 'Tuesday', startTime: '09:00 AM', endTime: '05:00 PM' },
        { day: 'Wednesday', startTime: '09:00 AM', endTime: '05:00 PM' },
        { day: 'Thursday', startTime: '09:00 AM', endTime: '05:00 PM' },
        { day: 'Friday', startTime: '09:00 AM', endTime: '05:00 PM' },
      ],
      joinedDate: new Date().toISOString().split('T')[0],
    };
    addDoctor(doctor);
    toast.success('Doctor added successfully!');
    router.push('/doctors');
  };

  return (
    <Box>
      <PageHeader
        title="Add New Doctor"
        subtitle="Register a new doctor in the hospital system"
        breadcrumbs={[{ label: 'Doctors', href: '/doctors' }, { label: 'Add Doctor' }]}
        actions={<Button variant="outlined" startIcon={<ArrowLeft size={16} />} onClick={() => router.back()}>Back</Button>}
      />
      <Card>
        <CardContent sx={{ p: 3 }}>
          <Formik initialValues={initialValues} validationSchema={doctorSchema} onSubmit={handleSubmit}>
            {({ isSubmitting }) => (
              <Form>
                <Grid container spacing={2.5}>
                  <Grid size={{ xs: 12, sm: 6 }}><FormTextField name="firstName" label="First Name" required /></Grid>
                  <Grid size={{ xs: 12, sm: 6 }}><FormTextField name="lastName" label="Last Name" required /></Grid>
                  <Grid size={{ xs: 12, sm: 6 }}><FormTextField name="specialization" label="Specialization" required /></Grid>
                  <Grid size={{ xs: 12, sm: 6 }}><FormSelect name="department" label="Department" options={DEPARTMENTS} required /></Grid>
                  <Grid size={{ xs: 12, sm: 6 }}><FormTextField name="phone" label="Phone" required /></Grid>
                  <Grid size={{ xs: 12, sm: 6 }}><FormTextField name="email" label="Email" type="email" required /></Grid>
                  <Grid size={{ xs: 12, sm: 4 }}><FormTextField name="consultationFee" label="Consultation Fee (INR)" type="number" required /></Grid>
                  <Grid size={{ xs: 12, sm: 4 }}><FormTextField name="experience" label="Experience (years)" type="number" required /></Grid>
                  <Grid size={{ xs: 12, sm: 4 }}><FormTextField name="qualification" label="Qualification" required /></Grid>
                  <Grid size={{ xs: 12 }}>
                    <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
                      <Button variant="outlined" onClick={() => router.back()}>Cancel</Button>
                      <Button type="submit" variant="contained" disabled={isSubmitting}>Save Doctor</Button>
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
