import React from 'react';
import { FormControl, FormControlLabel, Switch } from '@mui/material';

interface BooleanInputProps {
  value: boolean;
  onChange: (value: boolean) => void;
  label?: string;
}

export const BooleanInput: React.FC<BooleanInputProps> = ({
  value,
  onChange,
  label = 'Toggle',
}) => {
  return (
    <FormControl fullWidth>
      <FormControlLabel
        control={<Switch checked={value || false} onChange={(e) => onChange(e.target.checked)} />}
        label={value ? 'True' : 'False'}
      />
    </FormControl>
  );
};
