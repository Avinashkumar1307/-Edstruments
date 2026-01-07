import React from 'react';
import {
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Checkbox,
  ListItemText,
  OutlinedInput,
  Box,
  Chip,
} from '@mui/material';
import { FieldOption } from '../../types';

interface MultiSelectInputProps {
  value: string[];
  onChange: (value: string[]) => void;
  options: FieldOption[];
  label?: string;
}

export const MultiSelectInput: React.FC<MultiSelectInputProps> = ({
  value,
  onChange,
  options,
  label = 'Select Multiple',
}) => {
  const selectedValues = value || [];

  return (
    <FormControl fullWidth size="small">
      <InputLabel>{label}</InputLabel>
      <Select
        multiple
        value={selectedValues}
        onChange={(e) => {
          const newValue = e.target.value as string[];
          onChange(newValue);
        }}
        input={<OutlinedInput label={label} />}
        renderValue={(selected) => (
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
            {selected.map((val) => {
              const option = options.find((opt) => opt.value === val);
              return (
                <Chip
                  key={val}
                  label={option?.label || val}
                  size="small"
                  sx={{ height: 20 }}
                />
              );
            })}
          </Box>
        )}
      >
        {options.map((option) => (
          <MenuItem key={String(option.value)} value={option.value as string}>
            <Checkbox
              checked={selectedValues.indexOf(option.value as string) > -1}
              size="small"
            />
            <ListItemText primary={option.label} />
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
};
