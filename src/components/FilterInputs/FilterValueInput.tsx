import React from 'react';
import { FieldConfig, FieldType, Operator, NumberOperator, DateOperator } from '../../types';
import { TextInput } from './TextInput';
import { NumberInput } from './NumberInput';
import { NumberRangeInput } from './NumberRangeInput';
import { DateRangeInput } from './DateRangeInput';
import { SingleDateInput } from './SingleDateInput';
import { SelectInput } from './SelectInput';
import { MultiSelectInput } from './MultiSelectInput';
import { BooleanInput } from './BooleanInput';

interface FilterValueInputProps {
  fieldConfig: FieldConfig;
  operator: Operator;
  value: any;
  onChange: (value: any) => void;
}

export const FilterValueInput: React.FC<FilterValueInputProps> = ({
  fieldConfig,
  operator,
  value,
  onChange,
}) => {
  // Text input
  if (fieldConfig.type === FieldType.TEXT) {
    return <TextInput value={value || ''} onChange={onChange} label="Value" />;
  }

  // Number input
  if (fieldConfig.type === FieldType.NUMBER) {
    return <NumberInput value={value} onChange={onChange} label="Value" />;
  }

  // Amount/Currency input with range support
  if (fieldConfig.type === FieldType.AMOUNT) {
    if (operator === NumberOperator.BETWEEN) {
      return (
        <NumberRangeInput
          value={value || { min: null, max: null }}
          onChange={onChange}
          label="Amount Range"
        />
      );
    }
    return <NumberInput value={value} onChange={onChange} label="Amount" />;
  }

  // Date range input
  if (fieldConfig.type === FieldType.DATE_RANGE) {
    if (operator === DateOperator.BETWEEN) {
      return (
        <DateRangeInput value={value || { start: null, end: null }} onChange={onChange} />
      );
    }
    // For BEFORE and AFTER operators, use single date
    return <SingleDateInput value={value} onChange={onChange} label="Date" />;
  }

  // Single select
  if (fieldConfig.type === FieldType.SINGLE_SELECT) {
    if (!fieldConfig.options) return null;
    return (
      <SelectInput
        value={value}
        onChange={onChange}
        options={fieldConfig.options}
        label="Select Value"
      />
    );
  }

  // Multi-select
  if (fieldConfig.type === FieldType.MULTI_SELECT) {
    if (!fieldConfig.options) return null;
    return (
      <MultiSelectInput
        value={value || []}
        onChange={onChange}
        options={fieldConfig.options}
        label="Select Values"
      />
    );
  }

  // Boolean
  if (fieldConfig.type === FieldType.BOOLEAN) {
    if (!fieldConfig.options) return null;
    return (
      <SelectInput
        value={value}
        onChange={onChange}
        options={fieldConfig.options}
        label="Select Value"
      />
    );
  }

  return null;
};
