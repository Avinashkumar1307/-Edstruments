import React, { useMemo } from 'react';
import { Box, FormControl, InputLabel, Select, MenuItem, IconButton } from '@mui/material';
import { Trash2 } from 'lucide-react';
import { FilterCondition, Operator, OPERATOR_LABELS } from '../types';
import { FIELD_CONFIGS, getFieldConfig } from '../config/fieldConfig';
import { FilterValueInput } from './FilterInputs/FilterValueInput';

interface FilterRowProps {
  filter: FilterCondition;
  onUpdate: (filter: FilterCondition) => void;
  onRemove: () => void;
}

export const FilterRow: React.FC<FilterRowProps> = ({ filter, onUpdate, onRemove }) => {
  const fieldConfig = useMemo(() => getFieldConfig(filter.field), [filter.field]);

  const handleFieldChange = (newField: string) => {
    const newFieldConfig = getFieldConfig(newField);
    if (!newFieldConfig) return;

    // Reset operator and value when field changes
    const defaultOperator = newFieldConfig.operators[0];
    onUpdate({
      ...filter,
      field: newField,
      operator: defaultOperator,
      value: null,
    });
  };

  const handleOperatorChange = (newOperator: Operator) => {
    // Reset value when operator changes to a different type (e.g., single value to range)
    onUpdate({
      ...filter,
      operator: newOperator,
      value: null,
    });
  };

  const handleValueChange = (newValue: any) => {
    onUpdate({
      ...filter,
      value: newValue,
    });
  };

  return (
    <Box
      sx={{
        display: 'flex',
        gap: 2,
        alignItems: 'flex-start',
        p: 2.5,
        backgroundColor: '#ffffff',
        borderRadius: 2,
        border: '2px solid',
        borderColor: '#e0e0e0',
        boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
        transition: 'all 0.2s ease',
        '&:hover': {
          borderColor: 'primary.main',
          boxShadow: '0 4px 12px rgba(25, 118, 210, 0.15)',
        },
      }}
    >
      {/* Field Selector */}
      <FormControl
        size="small"
        sx={{
          minWidth: 200,
          '& .MuiOutlinedInput-root': {
            borderRadius: 1.5,
          }
        }}
      >
        <InputLabel>Field</InputLabel>
        <Select
          value={filter.field}
          onChange={(e) => handleFieldChange(e.target.value)}
          label="Field"
        >
          {FIELD_CONFIGS.map((config) => (
            <MenuItem key={config.name} value={config.name}>
              {config.label}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      {/* Operator Selector */}
      {fieldConfig && (
        <FormControl
          size="small"
          sx={{
            minWidth: 200,
            '& .MuiOutlinedInput-root': {
              borderRadius: 1.5,
            }
          }}
        >
          <InputLabel>Operator</InputLabel>
          <Select
            value={filter.operator}
            onChange={(e) => handleOperatorChange(e.target.value as Operator)}
            label="Operator"
          >
            {fieldConfig.operators.map((operator) => (
              <MenuItem key={operator} value={operator}>
                {OPERATOR_LABELS[operator]}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      )}

      {/* Value Input */}
      {fieldConfig && (
        <Box sx={{ flex: 1, minWidth: 220 }}>
          <FilterValueInput
            fieldConfig={fieldConfig}
            operator={filter.operator}
            value={filter.value}
            onChange={handleValueChange}
          />
        </Box>
      )}

      {/* Remove Button */}
      <IconButton
        onClick={onRemove}
        size="medium"
        color="error"
        sx={{
          mt: 0.5,
          backgroundColor: '#ffebee',
          '&:hover': {
            backgroundColor: '#ffcdd2',
          },
        }}
        aria-label="Remove filter"
      >
        <Trash2 size={18} />
      </IconButton>
    </Box>
  );
};
