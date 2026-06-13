'use client';

import { useParams, useRouter } from 'next/navigation';
import {
  Box, Card, CardContent, Grid, Typography, Avatar, Button, Divider, Chip,
} from '@mui/material';
import { ArrowLeft, Phone, Mail, Award, Clock } from 'lucide-react';
import PageHeader from '@/components/layout/PageHeader';
import StatusChip from '@/components/common/StatusChip';
import EmptyState from '@/components/common/EmptyState';
import { useHMSStore } from '@/store';
import { formatCurrency, formatDate, getInitials } from '@/utils/helpers';
import { COLORS } from '@/constants';

export default function DoctorProfilePage() {
  const params = useParams();
  const router = useRouter();
  const { doctors } = useHMSStore();
  const doctor = doctors.find((d) => d.id === params.id);

  if (!doctor) {
    return (
      <EmptyState icon={ArrowLeft} title="Doctor Not Found" actionLabel="Back to Doctors" onAction={() => router.push('/doctors')} />
    );
  }

  return (
    <Box>
      <PageHeader
        title={`${doctor.firstName} ${doctor.lastName}`}
        subtitle={`${doctor.specialization} | ${doctor.department}`}
        breadcrumbs={[{ label: 'Doctors', href: '/doctors' }, { label: `${doctor.firstName} ${doctor.lastName}` }]}
        actions={<Button variant="outlined" startIcon={<ArrowLeft size={16} />} onClick={() => router.push('/doctors')}>Back</Button>}
      />
      <Grid container spacing={2.5}>
        <Grid size={{ xs: 12, md: 4 }}>
          <Card>
            <CardContent sx={{ p: 3, textAlign: 'center' }}>
              <Avatar sx={{ width: 80, height: 80, mx: 'auto', mb: 2, bgcolor: COLORS.secondary, fontSize: '1.5rem' }}>
                {getInitials(doctor.firstName.replace('Dr. ', ''), doctor.lastName)}
              </Avatar>
              <Typography variant="h6" sx={{ fontWeight: 600 }}>{doctor.firstName} {doctor.lastName}</Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>{doctor.specialization}</Typography>
              <StatusChip status={doctor.status} />
              <Divider sx={{ my: 2 }} />
              <Box sx={{ textAlign: 'left' }}>
                {[
                  { icon: Award, label: 'Qualification', value: doctor.qualification },
                  { icon: Clock, label: 'Experience', value: `${doctor.experience} years` },
                  { icon: Phone, label: 'Phone', value: doctor.phone },
                  { icon: Mail, label: 'Email', value: doctor.email },
                ].map((item) => (
                  <Box key={item.label} sx={{ display: 'flex', gap: 1.5, mb: 1.5 }}>
                    <item.icon size={16} color={COLORS.textSecondary} style={{ marginTop: 2 }} />
                    <Box>
                      <Typography variant="caption" color="text.secondary">{item.label}</Typography>
                      <Typography variant="body2">{item.value}</Typography>
                    </Box>
                  </Box>
                ))}
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, md: 8 }}>
          <Grid container spacing={2.5}>
            <Grid size={{ xs: 12, sm: 6 }}>
              <Card><CardContent sx={{ p: 2.5 }}>
                <Typography variant="subtitle2" color="text.secondary">Consultation Fee</Typography>
                <Typography variant="h5" sx={{ fontWeight: 700, color: COLORS.primary }}>{formatCurrency(doctor.consultationFee)}</Typography>
              </CardContent></Card>
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <Card><CardContent sx={{ p: 2.5 }}>
                <Typography variant="subtitle2" color="text.secondary">Availability</Typography>
                <Typography variant="body1" sx={{ fontWeight: 500 }}>{doctor.availability}</Typography>
              </CardContent></Card>
            </Grid>
            <Grid size={{ xs: 12 }}>
              <Card>
                <CardContent sx={{ p: 2.5 }}>
                  <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>Weekly Schedule</Typography>
                  <Grid container spacing={1.5}>
                    {doctor.schedule.map((s) => (
                      <Grid size={{ xs: 12, sm: 6, md: 4 }} key={s.day}>
                        <Box sx={{ p: 2, bgcolor: COLORS.background, borderRadius: 2 }}>
                          <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>{s.day}</Typography>
                          <Typography variant="body2" color="text.secondary">{s.startTime} - {s.endTime}</Typography>
                        </Box>
                      </Grid>
                    ))}
                  </Grid>
                </CardContent>
              </Card>
            </Grid>
            <Grid size={{ xs: 12 }}>
              <Card><CardContent sx={{ p: 2.5 }}>
                <Typography variant="subtitle2" color="text.secondary">Joined Date</Typography>
                <Typography variant="body1">{formatDate(doctor.joinedDate)}</Typography>
              </CardContent></Card>
            </Grid>
          </Grid>
        </Grid>
      </Grid>
    </Box>
  );
}
