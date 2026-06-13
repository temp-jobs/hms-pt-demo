'use client';

import { TextField, MenuItem } from '@mui/material';
import { useField } from 'formik';

interface FormSelectProps {
  name: string;
  label: string;
  options: { value: string; label: string }[] | readonly string[];
  required?: boolean;
  disabled?: boolean;
}

export default function FormSelect({ name, label, options, required, disabled }: FormSelectProps) {
  const [field, meta] = useField(name);
  const normalizedOptions = options.map((opt) =>
    typeof opt === 'string' ? { value: opt, label: opt } : opt
  );

  return (
    <TextField
      {...field}
      select
      fullWidth
      label={label}
      required={required}
      disabled={disabled}
      error={meta.touched && Boolean(meta.error)}
      helperText={meta.touched && meta.error}
      size="small"
    >
      {normalizedOptions.map((opt) => (
        <MenuItem key={opt.value} value={opt.value}>
          {opt.label}
        </MenuItem>
      ))}
    </TextField>
  );
}
