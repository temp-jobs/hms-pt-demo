'use client';

import { Card, CardContent, Typography, Box } from '@mui/material';
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from 'recharts';
import { COLORS } from '@/constants';

interface ChartCardProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  height?: number;
}

function ChartCard({ title, subtitle, children, height = 300 }: ChartCardProps) {
  return (
    <Card sx={{ height: '100%' }}>
      <CardContent sx={{ p: 2.5 }}>
        <Typography variant="h6" sx={{ fontWeight: 600, mb: 0.5 }}>{title}</Typography>
        {subtitle && (
          <Typography variant="caption" color="text.secondary" sx={{ mb: 2, display: 'block' }}>
            {subtitle}
          </Typography>
        )}
        <Box sx={{ width: '100%', height, minHeight: height, minWidth: 0 }}>{children}</Box>
      </CardContent>
    </Card>
  );
}

interface RevenueLineChartProps {
  data: { month: string; revenue: number; expenses?: number }[];
}

export function RevenueLineChart({ data }: RevenueLineChartProps) {
  return (
    <ChartCard title="Revenue Trend" subtitle="Monthly revenue and expenses">
      <ResponsiveContainer>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke={COLORS.border} />
          <XAxis dataKey="month" tick={{ fontSize: 12 }} />
          <YAxis tick={{ fontSize: 12 }} tickFormatter={(v) => `${(v / 100000).toFixed(0)}L`} />
          <Tooltip formatter={(v) => [`₹${Number(v).toLocaleString('en-IN')}`, '']} />
          <Legend />
          <Line type="monotone" dataKey="revenue" stroke={COLORS.primary} strokeWidth={2} dot={{ r: 4 }} name="Revenue" />
          {data[0]?.expenses !== undefined && (
            <Line type="monotone" dataKey="expenses" stroke={COLORS.secondary} strokeWidth={2} dot={{ r: 4 }} name="Expenses" />
          )}
        </LineChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}

interface PatientGrowthChartProps {
  data: { month: string; newPatients: number; totalPatients?: number }[];
}

export function PatientGrowthChart({ data }: PatientGrowthChartProps) {
  return (
    <ChartCard title="Patient Growth" subtitle="New patient registrations per month">
      <ResponsiveContainer>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke={COLORS.border} />
          <XAxis dataKey="month" tick={{ fontSize: 12 }} />
          <YAxis tick={{ fontSize: 12 }} />
          <Tooltip />
          <Legend />
          <Bar dataKey="newPatients" fill={COLORS.primary} radius={[4, 4, 0, 0]} name="New Patients" />
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}

interface DepartmentDonutChartProps {
  data: { name: string; value: number; color: string }[];
}

export function DepartmentDonutChart({ data }: DepartmentDonutChartProps) {
  return (
    <ChartCard title="Department Distribution" subtitle="Patient distribution by department">
      <ResponsiveContainer>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={100}
            paddingAngle={2}
            dataKey="value"
            label={({ name, percent }) => `${name} ${((percent ?? 0) * 100).toFixed(0)}%`}
            labelLine={false}
          >
            {data.map((entry, i) => (
              <Cell key={i} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip formatter={(v) => [`${Number(v)}%`, 'Share']} />
        </PieChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}

interface SimpleBarChartProps {
  title: string;
  subtitle?: string;
  data: Record<string, unknown>[];
  dataKey: string;
  xKey: string;
  color?: string;
}

export function SimpleBarChart({ title, subtitle, data, dataKey, xKey, color = COLORS.primary }: SimpleBarChartProps) {
  return (
    <ChartCard title={title} subtitle={subtitle}>
      <ResponsiveContainer>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke={COLORS.border} />
          <XAxis dataKey={xKey} tick={{ fontSize: 11 }} />
          <YAxis tick={{ fontSize: 12 }} />
          <Tooltip />
          <Bar dataKey={dataKey} fill={color} radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}

interface SimpleLineChartProps {
  title: string;
  subtitle?: string;
  data: Record<string, unknown>[];
  dataKey: string;
  xKey: string;
  color?: string;
}

export function SimpleLineChart({ title, subtitle, data, dataKey, xKey, color = COLORS.primary }: SimpleLineChartProps) {
  return (
    <ChartCard title={title} subtitle={subtitle}>
      <ResponsiveContainer>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke={COLORS.border} />
          <XAxis dataKey={xKey} tick={{ fontSize: 11 }} />
          <YAxis tick={{ fontSize: 12 }} />
          <Tooltip />
          <Line type="monotone" dataKey={dataKey} stroke={color} strokeWidth={2} dot={{ r: 3 }} />
        </LineChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
