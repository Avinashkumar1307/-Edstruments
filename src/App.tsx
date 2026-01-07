import React, { useState, useMemo, useEffect } from 'react';
import { Container, Box, Typography, Button, Stack, Alert } from '@mui/material';
import { Download, RotateCcw } from 'lucide-react';
import { FilterCondition } from './types';
import { FilterBuilder } from './components/FilterBuilder';
import { DataTable } from './components/DataTable';
import { MOCK_EMPLOYEES } from './data/mockData';
import { filterEmployees, isValidFilterValue } from './utils/filterUtils';

const STORAGE_KEY = 'employee_filters';

function App() {
  const [filters, setFilters] = useState<FilterCondition[]>([]);
  const [showPersistenceMessage, setShowPersistenceMessage] = useState(false);

  // Load filters from localStorage on mount
  useEffect(() => {
    try {
      const savedFilters = localStorage.getItem(STORAGE_KEY);
      if (savedFilters) {
        const parsed = JSON.parse(savedFilters);
        setFilters(parsed);
        setShowPersistenceMessage(true);
        setTimeout(() => setShowPersistenceMessage(false), 5000);
      }
    } catch (error) {
      console.error('Failed to load saved filters:', error);
    }
  }, []);

  // Save filters to localStorage whenever they change
  useEffect(() => {
    if (filters.length > 0) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(filters));
      } catch (error) {
        console.error('Failed to save filters:', error);
      }
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  }, [filters]);

  // Filter data with memoization for performance
  const filteredData = useMemo(() => {
    // Only apply filters that have valid values
    const validFilters = filters.filter(isValidFilterValue);
    return filterEmployees(MOCK_EMPLOYEES, validFilters);
  }, [filters]);

  const handleExportCSV = () => {
    if (filteredData.length === 0) return;

    // Create CSV headers
    const headers = [
      'ID',
      'Name',
      'Email',
      'Department',
      'Role',
      'Salary',
      'Join Date',
      'Active',
      'Skills',
      'City',
      'State',
      'Country',
      'Projects',
      'Last Review',
      'Performance Rating',
    ];

    // Create CSV rows
    const rows = filteredData.map((emp) => [
      emp.id,
      emp.name,
      emp.email,
      emp.department,
      emp.role,
      emp.salary,
      emp.joinDate,
      emp.isActive ? 'Yes' : 'No',
      emp.skills.join('; '),
      emp.address.city,
      emp.address.state,
      emp.address.country,
      emp.projects,
      emp.lastReview,
      emp.performanceRating,
    ]);

    // Combine headers and rows
    const csvContent = [headers, ...rows]
      .map((row) => row.map((cell) => `"${cell}"`).join(','))
      .join('\n');

    // Create and download file
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `employees_filtered_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleExportJSON = () => {
    if (filteredData.length === 0) return;

    const jsonContent = JSON.stringify(filteredData, null, 2);
    const blob = new Blob([jsonContent], { type: 'application/json' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `employees_filtered_${new Date().toISOString().split('T')[0]}.json`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleResetFilters = () => {
    setFilters([]);
    localStorage.removeItem(STORAGE_KEY);
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        backgroundColor: 'background.default',
        py: 4,
        overflowX: 'hidden',
        width: '100%',
      }}
    >
      <Container maxWidth="xl" sx={{ px: { xs: 2, sm: 3 } }}>
        <Stack spacing={3}>
          {/* Header */}
          <Box>
            <Typography variant="h3" component="h1" gutterBottom fontWeight="bold">
              Employee Data Filtering System
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Filter and analyze employee data with dynamic, type-safe filters
            </Typography>
          </Box>

          {/* Persistence message */}
          {showPersistenceMessage && (
            <Alert severity="info" onClose={() => setShowPersistenceMessage(false)}>
              Restored {filters.length} saved filter{filters.length !== 1 ? 's' : ''} from your last
              session
            </Alert>
          )}

          {/* Action Buttons */}
          <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
            <Button
              variant="outlined"
              startIcon={<Download size={18} />}
              onClick={handleExportCSV}
              disabled={filteredData.length === 0}
            >
              Export to CSV
            </Button>
            <Button
              variant="outlined"
              startIcon={<Download size={18} />}
              onClick={handleExportJSON}
              disabled={filteredData.length === 0}
            >
              Export to JSON
            </Button>
            {filters.length > 0 && (
              <Button
                variant="outlined"
                color="secondary"
                startIcon={<RotateCcw size={18} />}
                onClick={handleResetFilters}
              >
                Reset All Filters
              </Button>
            )}
          </Box>

          {/* Filter Builder */}
          <FilterBuilder filters={filters} onFiltersChange={setFilters} />

          {/* Stats */}
          {filters.length > 0 && (
            <Alert severity="success" icon={false}>
              <Typography variant="body2">
                <strong>Filter Results:</strong> Found {filteredData.length} of {MOCK_EMPLOYEES.length}{' '}
                employees (
                {((filteredData.length / MOCK_EMPLOYEES.length) * 100).toFixed(1)}%)
              </Typography>
            </Alert>
          )}

          {/* Data Table */}
          <DataTable data={filteredData} totalRecords={MOCK_EMPLOYEES.length} />
        </Stack>
      </Container>
    </Box>
  );
}

export default App;
