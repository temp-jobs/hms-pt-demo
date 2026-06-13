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
import { patientSchema } from '@/utils/validation';
import { generateId } from '@/utils/helpers';
import { GENDERS, BLOOD_GROUPS } from '@/constants';
import type { Patient } from '@/types';

const initialValues = {
  firstName: '',
  lastName: '',
  age: '',
  gender: '',
  bloodGroup: '',
  phone: '',
  email: '',
  address: '',
  emergencyContact: '',
  medicalNotes: '',
};

export default function AddPatientPage() {
  const router = useRouter();
  const { addPatient } = useHMSStore();

  const handleSubmit = (values: typeof initialValues) => {
    const patient: Patient = {
      id: generateId('PAT'),
      firstName: values.firstName,
      lastName: values.lastName,
      age: Number(values.age),
      gender: values.gender as Patient['gender'],
      bloodGroup: values.bloodGroup as Patient['bloodGroup'],
      phone: values.phone,
      email: values.email,
      address: values.address,
      emergencyContact: values.emergencyContact,
      medicalNotes: values.medicalNotes,
      status: 'Active',
      registeredDate: new Date().toISOString().split('T')[0],
    };
    addPatient(patient);
    toast.success('Patient registered successfully!');
    router.push('/patients');
  };

  return (
    <Box>
      <PageHeader
        title="Register New Patient"
        subtitle="Fill in the patient details to create a new record"
        breadcrumbs={[{ label: 'Patients', href: '/patients' }, { label: 'Add Patient' }]}
        actions={
          <Button variant="outlined" startIcon={<ArrowLeft size={16} />} onClick={() => router.back()}>
            Back
          </Button>
        }
      />
      <Card>
        <CardContent sx={{ p: 3 }}>
          <Formik
            initialValues={initialValues}
            validationSchema={patientSchema}
            onSubmit={handleSubmit}
          >
            {({ isSubmitting }) => (
              <Form>
                <Grid container spacing={2.5}>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <FormTextField name="firstName" label="First Name" required />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <FormTextField name="lastName" label="Last Name" required />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 4 }}>
                    <FormTextField name="age" label="Age" type="number" required />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 4 }}>
                    <FormSelect name="gender" label="Gender" options={GENDERS} required />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 4 }}>
                    <FormSelect name="bloodGroup" label="Blood Group" options={BLOOD_GROUPS} required />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <FormTextField name="phone" label="Phone Number" required placeholder="10-digit mobile number" />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <FormTextField name="email" label="Email" type="email" required />
                  </Grid>
                  <Grid size={{ xs: 12 }}>
                    <FormTextField name="address" label="Address" multiline rows={2} required />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <FormTextField name="emergencyContact" label="Emergency Contact" required placeholder="10-digit mobile number" />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <FormTextField name="medicalNotes" label="Medical Notes" multiline rows={2} />
                  </Grid>
                  <Grid size={{ xs: 12 }}>
                    <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
                      <Button variant="outlined" onClick={() => router.back()}>Cancel</Button>
                      <Button type="submit" variant="contained" disabled={isSubmitting}>Save Patient</Button>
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
