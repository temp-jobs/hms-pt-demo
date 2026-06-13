'use client';

import { Chip } from '@mui/material';
import { getStatusColor } from '@/utils/helpers';

interface StatusChipProps {
  status: string;
  size?: 'small' | 'medium';
}

export default function StatusChip({ status, size = 'small' }: StatusChipProps) {
  const color = getStatusColor(status);
  return (
    <Chip
      label={status}
      size={size}
      color={color}
      variant={color === 'default' ? 'outlined' : 'filled'}
      sx={{ fontWeight: 500, fontSize: '0.75rem' }}
    />
  );
}
