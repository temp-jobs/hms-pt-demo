'use client';

import { Box, Card, CardContent, Grid, Typography, Switch, FormControlLabel, Divider, TextField, Button } from '@mui/material';
import { Building2, Bell, Shield, Palette } from 'lucide-react';
import PageHeader from '@/components/layout/PageHeader';
import { HOSPITAL_NAME, APP_NAME, COLORS } from '@/constants';

export default function SettingsPage() {
  return (
    <Box>
      <PageHeader
        title="Settings"
        subtitle="Configure hospital system preferences"
        breadcrumbs={[{ label: 'Settings' }]}
      />

      <Grid container spacing={2.5}>
        <Grid size={{ xs: 12, md: 6 }}>
          <Card>
            <CardContent sx={{ p: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
                <Building2 size={20} color={COLORS.primary} />
                <Typography variant="h6" sx={{ fontWeight: 600 }}>Hospital Information</Typography>
              </Box>
              <Grid container spacing={2}>
                <Grid size={{ xs: 12 }}>
                  <TextField fullWidth size="small" label="Hospital Name" defaultValue={HOSPITAL_NAME} />
                </Grid>
                <Grid size={{ xs: 12 }}>
                  <TextField fullWidth size="small" label="System Name" defaultValue={APP_NAME} />
                </Grid>
                <Grid size={{ xs: 12 }}>
                  <TextField fullWidth size="small" label="Address" defaultValue="123 Healthcare Avenue, Mumbai - 400001" multiline rows={2} />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField fullWidth size="small" label="Phone" defaultValue="+91 22 1234 5678" />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField fullWidth size="small" label="Email" defaultValue="admin@medicarehospital.com" />
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <Card>
            <CardContent sx={{ p: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
                <Bell size={20} color={COLORS.secondary} />
                <Typography variant="h6" sx={{ fontWeight: 600 }}>Notifications</Typography>
              </Box>
              {[
                { label: 'Low stock alerts', defaultChecked: true },
                { label: 'Appointment reminders', defaultChecked: true },
                { label: 'Emergency case alerts', defaultChecked: true },
                { label: 'Payment due reminders', defaultChecked: true },
                { label: 'Lab report notifications', defaultChecked: false },
              ].map((item) => (
                <FormControlLabel
                  key={item.label}
                  control={<Switch defaultChecked={item.defaultChecked} />}
                  label={item.label}
                  sx={{ display: 'block', mb: 0.5 }}
                />
              ))}
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <Card>
            <CardContent sx={{ p: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
                <Shield size={20} color={COLORS.warning} />
                <Typography variant="h6" sx={{ fontWeight: 600 }}>Security</Typography>
              </Box>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                This is a demo prototype. Authentication and security features are not implemented.
              </Typography>
              <FormControlLabel control={<Switch />} label="Two-factor authentication" sx={{ display: 'block', mb: 0.5 }} />
              <FormControlLabel control={<Switch defaultChecked />} label="Session timeout (30 min)" sx={{ display: 'block', mb: 0.5 }} />
              <FormControlLabel control={<Switch defaultChecked />} label="Audit logging" sx={{ display: 'block' }} />
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <Card>
            <CardContent sx={{ p: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
                <Palette size={20} color="#8B5CF6" />
                <Typography variant="h6" sx={{ fontWeight: 600 }}>Appearance</Typography>
              </Box>
              <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
                {[
                  { color: COLORS.primary, label: 'Primary' },
                  { color: COLORS.secondary, label: 'Secondary' },
                  { color: COLORS.success, label: 'Success' },
                  { color: COLORS.warning, label: 'Warning' },
                ].map((c) => (
                  <Box key={c.label} sx={{ textAlign: 'center' }}>
                    <Box sx={{ width: 40, height: 40, borderRadius: 2, bgcolor: c.color, mb: 0.5 }} />
                    <Typography variant="caption">{c.label}</Typography>
                  </Box>
                ))}
              </Box>
              <Divider sx={{ my: 2 }} />
              <Typography variant="body2" color="text.secondary">
                Theme: Modern Medical Enterprise (Default)
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12 }}>
          <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 2 }}>
            <Button variant="outlined">Reset to Defaults</Button>
            <Button variant="contained" onClick={() => {}}>Save Settings</Button>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
}
