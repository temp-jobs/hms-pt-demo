'use client';

import { Box, Grid } from '@mui/material';
import PageHeader from '@/components/layout/PageHeader';
import {
  RevenueLineChart, PatientGrowthChart, DepartmentDonutChart,
  SimpleBarChart, SimpleLineChart,
} from '@/components/charts/Charts';
import { revenueData, patientGrowthData, departmentData, beds } from '@/data';
import { useHMSStore } from '@/store';
import { COLORS } from '@/constants';

export default function ReportsPage() {
  const { doctors } = useHMSStore();

  const doctorPerformance = doctors.slice(0, 10).map((d, i) => ({
    name: d.lastName,
    patients: 20 + ((i * 37 + 13) % 80),
    revenue: 100000 + ((i * 87341 + 29) % 500000),
  }));

  const bedOccupancy = [
    { month: 'Jan', rate: 72 }, { month: 'Feb', rate: 68 }, { month: 'Mar', rate: 75 },
    { month: 'Apr', rate: 80 }, { month: 'May', rate: 78 }, { month: 'Jun', rate: 82 },
    { month: 'Jul', rate: 85 }, { month: 'Aug', rate: 79 }, { month: 'Sep', rate: 83 },
    { month: 'Oct', rate: 87 }, { month: 'Nov', rate: 84 }, { month: 'Dec', rate: 88 },
  ];

  const currentOccupancy = Math.round((beds.filter((b) => b.status === 'Occupied').length / beds.length) * 100);

  return (
    <Box>
      <PageHeader
        title="Reports & Analytics"
        subtitle="Comprehensive hospital performance analytics and insights"
        breadcrumbs={[{ label: 'Reports' }]}
      />

      <Grid container spacing={2.5}>
        <Grid size={{ xs: 12, lg: 8 }}>
          <RevenueLineChart data={revenueData} />
        </Grid>
        <Grid size={{ xs: 12, lg: 4 }}>
          <DepartmentDonutChart data={departmentData} />
        </Grid>
        <Grid size={{ xs: 12, lg: 6 }}>
          <PatientGrowthChart data={patientGrowthData} />
        </Grid>
        <Grid size={{ xs: 12, lg: 6 }}>
          <SimpleBarChart
            title="Doctor Performance"
            subtitle="Patients handled this quarter"
            data={doctorPerformance}
            dataKey="patients"
            xKey="name"
            color={COLORS.secondary}
          />
        </Grid>
        <Grid size={{ xs: 12, lg: 6 }}>
          <SimpleLineChart
            title="Bed Occupancy Analytics"
            subtitle={`Current occupancy: ${currentOccupancy}%`}
            data={bedOccupancy}
            dataKey="rate"
            xKey="month"
            color={COLORS.warning}
          />
        </Grid>
        <Grid size={{ xs: 12, lg: 6 }}>
          <SimpleBarChart
            title="Revenue by Doctor"
            subtitle="Quarterly revenue contribution"
            data={doctorPerformance}
            dataKey="revenue"
            xKey="name"
            color="#8B5CF6"
          />
        </Grid>
      </Grid>
    </Box>
  );
}
