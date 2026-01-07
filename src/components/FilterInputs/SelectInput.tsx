import React from 'react';
import { FormControl, InputLabel, Select, MenuItem } from '@mui/material';
import { FieldOption } from '../../types';

interface SelectInputProps {
  value: string | number | boolean;
  onChange: (value: string | number | boolean) => void;
  options: FieldOption[];
  label?: string;
}

export const SelectInput: React.FC<SelectInputProps> = ({
  value,
  onChange,
  options,
  label = 'Select',
}) => {
  return (
    <FormControl fullWidth size="small">
      <InputLabel>{label}</InputLabel>
      <Select
        value={value === null || value === undefined ? '' : value}
        onChange={(e) => onChange(e.target.value as string | number | boolean)}
        label={label}
      >
        {options.map((option) => (
          <MenuItem key={String(option.value)} value={option.value as any}>
            {option.label}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
};
