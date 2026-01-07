import React from 'react';
import { Box, TextField } from '@mui/material';
import { NumberRangeValue } from '../../types';

interface NumberRangeInputProps {
  value: NumberRangeValue;
  onChange: (value: NumberRangeValue) => void;
  label?: string;
}

export const NumberRangeInput: React.FC<NumberRangeInputProps> = ({
  value,
  onChange,
  label = 'Range',
}) => {
  const handleMinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    const min = val === '' ? null : parseFloat(val);
    onChange({ ...value, min: isNaN(min!) ? null : min });
  };

  const handleMaxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    const max = val === '' ? null : parseFloat(val);
    onChange({ ...value, max: isNaN(max!) ? null : max });
  };

  return (
    <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
      <TextField
        size="small"
        type="number"
        label="Min"
        placeholder="Min"
        value={value.min === null ? '' : value.min}
        onChange={handleMinChange}
        variant="outlined"
        sx={{ flex: 1 }}
      />
      <Box sx={{ color: 'text.secondary' }}>-</Box>
      <TextField
        size="small"
        type="number"
        label="Max"
        placeholder="Max"
        value={value.max === null ? '' : value.max}
        onChange={handleMaxChange}
        variant="outlined"
        sx={{ flex: 1 }}
      />
    </Box>
  );
};
