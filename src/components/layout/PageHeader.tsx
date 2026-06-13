'use client';

import { Box, Typography, Breadcrumbs, Link, Button } from '@mui/material';
import { ChevronRight, Home } from 'lucide-react';
import NextLink from 'next/link';
import { COLORS } from '@/constants';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  breadcrumbs?: BreadcrumbItem[];
  action?: {
    label: string;
    onClick?: () => void;
    href?: string;
    icon?: React.ReactNode;
  };
  actions?: React.ReactNode;
}

export default function PageHeader({ title, subtitle, breadcrumbs, action, actions }: PageHeaderProps) {
  return (
    <Box sx={{ mb: 3 }}>
      {breadcrumbs && breadcrumbs.length > 0 && (
        <Breadcrumbs
          separator={<ChevronRight size={14} color={COLORS.textSecondary} />}
          sx={{ mb: 1.5 }}
        >
          <Link component={NextLink} href="/" underline="hover" color="text.secondary" sx={{ display: 'flex', alignItems: 'center', gap: 0.5, fontSize: '0.8125rem' }}>
            <Home size={14} />
            Home
          </Link>
          {breadcrumbs.map((item, i) =>
            item.href && i < breadcrumbs.length - 1 ? (
              <Link key={item.label} component={NextLink} href={item.href} underline="hover" color="text.secondary" sx={{ fontSize: '0.8125rem' }}>
                {item.label}
              </Link>
            ) : (
              <Typography key={item.label} color="text.primary" sx={{ fontSize: '0.8125rem', fontWeight: 500 }}>
                {item.label}
              </Typography>
            )
          )}
        </Breadcrumbs>
      )}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 700, color: COLORS.text }}>
            {title}
          </Typography>
          {subtitle && (
            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
              {subtitle}
            </Typography>
          )}
        </Box>
        <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'center' }}>
          {actions}
          {action && (
            action.href ? (
              <Button
                component={NextLink}
                href={action.href}
                variant="contained"
                startIcon={action.icon}
              >
                {action.label}
              </Button>
            ) : (
              <Button variant="contained" startIcon={action.icon} onClick={action.onClick}>
                {action.label}
              </Button>
            )
          )}
        </Box>
      </Box>
    </Box>
  );
}
