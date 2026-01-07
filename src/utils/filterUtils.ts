import {
  Employee,
  FilterCondition,
  TextOperator,
  NumberOperator,
  DateOperator,
  SelectOperator,
  BooleanOperator,
  DateRangeValue,
  NumberRangeValue,
} from '../types';
import { getFieldConfig } from '../config/fieldConfig';

// Helper to get nested object value using dot notation
const getNestedValue = (obj: any, path: string): any => {
  return path.split('.').reduce((current, key) => current?.[key], obj);
};

// Text filtering
const matchTextFilter = (
  value: string,
  operator: TextOperator,
  filterValue: string
): boolean => {
  if (!value || !filterValue) return false;

  const lowerValue = value.toLowerCase();
  const lowerFilter = filterValue.toLowerCase();

  switch (operator) {
    case TextOperator.EQUALS:
      return lowerValue === lowerFilter;
    case TextOperator.CONTAINS:
      return lowerValue.includes(lowerFilter);
    case TextOperator.STARTS_WITH:
      return lowerValue.startsWith(lowerFilter);
    case TextOperator.ENDS_WITH:
      return lowerValue.endsWith(lowerFilter);
    case TextOperator.NOT_CONTAINS:
      return !lowerValue.includes(lowerFilter);
    default:
      return false;
  }
};

// Number filtering
const matchNumberFilter = (
  value: number,
  operator: NumberOperator,
  filterValue: number | NumberRangeValue
): boolean => {
  if (value === null || value === undefined) return false;

  if (operator === NumberOperator.BETWEEN) {
    const range = filterValue as NumberRangeValue;
    if (range.min === null || range.max === null) return false;
    return value >= range.min && value <= range.max;
  }

  const numericFilter = filterValue as number;
  if (numericFilter === null || numericFilter === undefined) return false;

  switch (operator) {
    case NumberOperator.EQUALS:
      return value === numericFilter;
    case NumberOperator.GREATER_THAN:
      return value > numericFilter;
    case NumberOperator.LESS_THAN:
      return value < numericFilter;
    case NumberOperator.GREATER_THAN_EQUAL:
      return value >= numericFilter;
    case NumberOperator.LESS_THAN_EQUAL:
      return value <= numericFilter;
    default:
      return false;
  }
};

// Date filtering
const matchDateFilter = (
  value: string,
  operator: DateOperator,
  filterValue: DateRangeValue | Date
): boolean => {
  if (!value) return false;

  const dateValue = new Date(value);
  if (isNaN(dateValue.getTime())) return false;

  if (operator === DateOperator.BETWEEN) {
    const range = filterValue as DateRangeValue;
    if (!range.start || !range.end) return false;

    const startDate = new Date(range.start);
    const endDate = new Date(range.end);

    // Set time to start and end of day for proper comparison
    startDate.setHours(0, 0, 0, 0);
    endDate.setHours(23, 59, 59, 999);

    return dateValue >= startDate && dateValue <= endDate;
  }

  const compareDate = filterValue as Date;
  if (!compareDate) return false;

  const compDate = new Date(compareDate);
  compDate.setHours(0, 0, 0, 0);
  dateValue.setHours(0, 0, 0, 0);

  switch (operator) {
    case DateOperator.BEFORE:
      return dateValue < compDate;
    case DateOperator.AFTER:
      return dateValue > compDate;
    default:
      return false;
  }
};

// Select filtering
const matchSelectFilter = (
  value: string | string[],
  operator: SelectOperator,
  filterValue: string | string[]
): boolean => {
  if (operator === SelectOperator.IS) {
    return value === filterValue;
  }

  if (operator === SelectOperator.IS_NOT) {
    return value !== filterValue;
  }

  // For array values (multi-select fields)
  if (Array.isArray(value)) {
    const filterArray = Array.isArray(filterValue) ? filterValue : [filterValue];

    if (operator === SelectOperator.IN) {
      // Check if any of the filter values exist in the value array
      return filterArray.some((fv) => value.includes(fv));
    }

    if (operator === SelectOperator.NOT_IN) {
      // Check if none of the filter values exist in the value array
      return !filterArray.some((fv) => value.includes(fv));
    }
  }

  return false;
};

// Boolean filtering
const matchBooleanFilter = (
  value: boolean,
  operator: BooleanOperator,
  filterValue: boolean
): boolean => {
  if (operator === BooleanOperator.IS) {
    return value === filterValue;
  }
  return false;
};

// Main filter function
const matchesFilter = (employee: Employee, filter: FilterCondition): boolean => {
  const fieldConfig = getFieldConfig(filter.field);
  if (!fieldConfig) return true;

  // Get the value from the employee object (handles nested paths)
  const fieldPath = fieldConfig.path || filter.field;
  const value = getNestedValue(employee, fieldPath);

  // Handle empty filter values
  if (
    filter.value === null ||
    filter.value === undefined ||
    filter.value === '' ||
    (Array.isArray(filter.value) && filter.value.length === 0)
  ) {
    return true;
  }

  // Apply filter based on field type
  switch (fieldConfig.type) {
    case 'text':
      return matchTextFilter(value, filter.operator as TextOperator, filter.value);

    case 'number':
    case 'amount':
      return matchNumberFilter(value, filter.operator as NumberOperator, filter.value);

    case 'date':
    case 'date_range':
      return matchDateFilter(value, filter.operator as DateOperator, filter.value);

    case 'single_select':
      return matchSelectFilter(value, filter.operator as SelectOperator, filter.value);

    case 'multi_select':
      return matchSelectFilter(value, filter.operator as SelectOperator, filter.value);

    case 'boolean':
      return matchBooleanFilter(value, filter.operator as BooleanOperator, filter.value);

    default:
      return true;
  }
};

// Main export function to filter employees
export const filterEmployees = (
  employees: Employee[],
  filters: FilterCondition[]
): Employee[] => {
  if (filters.length === 0) {
    return employees;
  }

  return employees.filter((employee) => {
    // All filters must match (AND logic between different filters)
    return filters.every((filter) => matchesFilter(employee, filter));
  });
};

// Helper to validate filter value
export const isValidFilterValue = (filter: FilterCondition): boolean => {
  if (!filter.value) return false;

  const fieldConfig = getFieldConfig(filter.field);
  if (!fieldConfig) return false;

  switch (fieldConfig.type) {
    case 'text':
      return typeof filter.value === 'string' && filter.value.trim() !== '';

    case 'number':
    case 'amount':
      if (filter.operator === NumberOperator.BETWEEN) {
        const range = filter.value as NumberRangeValue;
        return (
          range.min !== null &&
          range.max !== null &&
          !isNaN(range.min) &&
          !isNaN(range.max) &&
          range.min <= range.max
        );
      }
      return typeof filter.value === 'number' && !isNaN(filter.value);

    case 'date':
    case 'date_range':
      if (filter.operator === DateOperator.BETWEEN) {
        const range = filter.value as DateRangeValue;
        return range.start !== null && range.end !== null;
      }
      return filter.value instanceof Date && !isNaN(filter.value.getTime());

    case 'single_select':
      return filter.value !== null && filter.value !== undefined;

    case 'multi_select':
      return Array.isArray(filter.value) && filter.value.length > 0;

    case 'boolean':
      return typeof filter.value === 'boolean';

    default:
      return false;
  }
};
