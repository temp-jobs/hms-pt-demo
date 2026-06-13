'use client';

import { TextField, InputAdornment } from '@mui/material';
import { Search } from 'lucide-react';
import { COLORS } from '@/constants';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  width?: number | string;
}

export default function SearchBar({ value, onChange, placeholder = 'Search...', width = 280 }: SearchBarProps) {
  return (
    <TextField
      size="small"
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      sx={{ width }}
      InputProps={{
        startAdornment: (
          <InputAdornment position="start">
            <Search size={18} color={COLORS.textSecondary} />
          </InputAdornment>
        ),
      }}
    />
  );
}
