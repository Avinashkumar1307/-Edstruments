// Core Data Types
export interface Employee {
  id: number;
  name: string;
  email: string;
  department: string;
  role: string;
  salary: number;
  joinDate: string;
  isActive: boolean;
  skills: string[];
  address: {
    city: string;
    state: string;
    country: string;
  };
  projects: number;
  lastReview: string;
  performanceRating: number;
}

// Field Type Enums
export enum FieldType {
  TEXT = 'text',
  NUMBER = 'number',
  DATE = 'date',
  AMOUNT = 'amount',
  BOOLEAN = 'boolean',
  SINGLE_SELECT = 'single_select',
  MULTI_SELECT = 'multi_select',
  DATE_RANGE = 'date_range',
  NUMBER_RANGE = 'number_range',
}

// Operator Types
export enum TextOperator {
  EQUALS = 'equals',
  CONTAINS = 'contains',
  STARTS_WITH = 'starts_with',
  ENDS_WITH = 'ends_with',
  NOT_CONTAINS = 'not_contains',
}

export enum NumberOperator {
  EQUALS = 'equals',
  GREATER_THAN = 'greater_than',
  LESS_THAN = 'less_than',
  GREATER_THAN_EQUAL = 'greater_than_equal',
  LESS_THAN_EQUAL = 'less_than_equal',
  BETWEEN = 'between',
}

export enum DateOperator {
  BETWEEN = 'between',
  BEFORE = 'before',
  AFTER = 'after',
}

export enum SelectOperator {
  IS = 'is',
  IS_NOT = 'is_not',
  IN = 'in',
  NOT_IN = 'not_in',
}

export enum BooleanOperator {
  IS = 'is',
}

export type Operator =
  | TextOperator
  | NumberOperator
  | DateOperator
  | SelectOperator
  | BooleanOperator;

// Field Configuration
export interface FieldOption {
  label: string;
  value: string | number | boolean;
}

export interface FieldConfig {
  name: string;
  label: string;
  type: FieldType;
  operators: Operator[];
  options?: FieldOption[]; // For select fields
  path?: string; // For nested fields (e.g., 'address.city')
}

// Filter Condition
export interface FilterCondition {
  id: string;
  field: string;
  operator: Operator;
  value: any;
}

// Filter Value Types
export interface DateRangeValue {
  start: Date | null;
  end: Date | null;
}

export interface NumberRangeValue {
  min: number | null;
  max: number | null;
}

// Operator Display Names
export const OPERATOR_LABELS: Record<string, string> = {
  // Text operators
  'equals': 'Equals',
  'contains': 'Contains',
  'starts_with': 'Starts With',
  'ends_with': 'Ends With',
  'not_contains': 'Does Not Contain',

  // Number operators
  'greater_than': 'Greater Than',
  'less_than': 'Less Than',
  'greater_than_equal': 'Greater Than or Equal',
  'less_than_equal': 'Less Than or Equal',
  'between': 'Between',

  // Date operators
  'before': 'Before',
  'after': 'After',

  // Select operators
  'is': 'Is',
  'is_not': 'Is Not',
  'in': 'In',
  'not_in': 'Not In',
};
