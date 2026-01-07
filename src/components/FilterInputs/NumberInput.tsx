import React from 'react';
import { TextField } from '@mui/material';

interface NumberInputProps {
  value: number | null;
  onChange: (value: number | null) => void;
  label?: string;
  placeholder?: string;
}

export const NumberInput: React.FC<NumberInputProps> = ({
  value,
  onChange,
  label = 'Value',
  placeholder = 'Enter number...',
}) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    if (val === '') {
      onChange(null);
    } else {
      const num = parseFloat(val);
      if (!isNaN(num)) {
        onChange(num);
      }
    }
  };

  return (
    <TextField
      fullWidth
      size="small"
      type="number"
      label={label}
      placeholder={placeholder}
      value={value === null ? '' : value}
      onChange={handleChange}
      variant="outlined"
    />
  );
};
