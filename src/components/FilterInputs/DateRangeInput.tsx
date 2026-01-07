import React from 'react';
import { Box } from '@mui/material';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { DateRangeValue } from '../../types';

interface DateRangeInputProps {
  value: DateRangeValue;
  onChange: (value: DateRangeValue) => void;
}

export const DateRangeInput: React.FC<DateRangeInputProps> = ({ value, onChange }) => {
  return (
    <LocalizationProvider dateAdapter={AdapterDateFns}>
      <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
        <DatePicker
          label="Start Date"
          value={value.start}
          onChange={(newValue) => onChange({ ...value, start: newValue })}
          slotProps={{
            textField: {
              size: 'small',
              fullWidth: true,
            },
          }}
        />
        <Box sx={{ color: 'text.secondary' }}>-</Box>
        <DatePicker
          label="End Date"
          value={value.end}
          onChange={(newValue) => onChange({ ...value, end: newValue })}
          slotProps={{
            textField: {
              size: 'small',
              fullWidth: true,
            },
          }}
        />
      </Box>
    </LocalizationProvider>
  );
};
