'use client';

import { TextField } from '@mui/material';
import { useField } from 'formik';

interface FormTextFieldProps {
  name: string;
  label: string;
  type?: string;
  multiline?: boolean;
  rows?: number;
  required?: boolean;
  disabled?: boolean;
  placeholder?: string;
}

export default function FormTextField({
  name, label, type = 'text', multiline, rows, required, disabled, placeholder,
}: FormTextFieldProps) {
  const [field, meta] = useField(name);
  return (
    <TextField
      {...field}
      fullWidth
      label={label}
      type={type}
      multiline={multiline}
      rows={rows}
      required={required}
      disabled={disabled}
      placeholder={placeholder}
      error={meta.touched && Boolean(meta.error)}
      helperText={meta.touched && meta.error}
      size="small"
    />
  );
}
