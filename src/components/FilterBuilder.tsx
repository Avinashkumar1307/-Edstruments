import React, { useCallback } from 'react';
import { Box, Button, Paper, Typography, Stack } from '@mui/material';
import { Plus, X } from 'lucide-react';
import { FilterCondition } from '../types';
import { FilterRow } from './FilterRow';
import { FIELD_CONFIGS } from '../config/fieldConfig';

interface FilterBuilderProps {
  filters: FilterCondition[];
  onFiltersChange: (filters: FilterCondition[]) => void;
}

export const FilterBuilder: React.FC<FilterBuilderProps> = ({ filters, onFiltersChange }) => {
  const generateFilterId = () => {
    return `filter_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  };

  const handleAddFilter = useCallback(() => {
    const firstField = FIELD_CONFIGS[0];
    const newFilter: FilterCondition = {
      id: generateFilterId(),
      field: firstField.name,
      operator: firstField.operators[0],
      value: null,
    };
    onFiltersChange([...filters, newFilter]);
  }, [filters, onFiltersChange]);

  const handleUpdateFilter = useCallback(
    (id: string, updatedFilter: FilterCondition) => {
      const newFilters = filters.map((f) => (f.id === id ? updatedFilter : f));
      onFiltersChange(newFilters);
    },
    [filters, onFiltersChange]
  );

  const handleRemoveFilter = useCallback(
    (id: string) => {
      const newFilters = filters.filter((f) => f.id !== id);
      onFiltersChange(newFilters);
    },
    [filters, onFiltersChange]
  );

  const handleClearAll = useCallback(() => {
    onFiltersChange([]);
  }, [onFiltersChange]);

  return (
    <Paper
      elevation={3}
      sx={{
        p: 3,
        background: 'linear-gradient(to bottom, #ffffff 0%, #f8f9fa 100%)',
        border: '1px solid',
        borderColor: 'divider',
      }}
    >
      {/* Header */}
      <Box sx={{ mb: 3 }}>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            mb: 2,
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            {/* Accent Bar */}
            <Box
              sx={{
                width: 5,
                height: 48,
                background: 'linear-gradient(180deg, #1976d2 0%, #42a5f5 100%)',
                borderRadius: 2,
                boxShadow: '0 0 10px rgba(25, 118, 210, 0.3)',
              }}
            />

            {/* Title Section */}
            <Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 0.5 }}>
                <Typography
                  variant="h4"
                  component="h2"
                  sx={{
                    fontWeight: 800,
                    background: 'linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                    letterSpacing: '-0.5px',
                  }}
                >
                  Filters
                </Typography>

                {/* Active Filter Count Badge */}
                {filters.length > 0 && (
                  <Box
                    sx={{
                      px: 1.5,
                      py: 0.5,
                      background: 'linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)',
                      color: 'white',
                      borderRadius: 2,
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      boxShadow: '0 2px 8px rgba(25, 118, 210, 0.25)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 0.5,
                    }}
                  >
                    <Box
                      sx={{
                        width: 6,
                        height: 6,
                        borderRadius: '50%',
                        backgroundColor: '#90ee90',
                        animation: 'pulse 2s infinite',
                        '@keyframes pulse': {
                          '0%, 100%': { opacity: 1 },
                          '50%': { opacity: 0.5 },
                        },
                      }}
                    />
                    {filters.length} Active
                  </Box>
                )}
              </Box>

              {/* Subtitle */}
              <Typography
                variant="body2"
                sx={{
                  color: 'text.secondary',
                  fontWeight: 500,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 0.5,
                }}
              >
                {filters.length === 0 ? (
                  <>
                    <span style={{ fontSize: '1.1rem' }}>🔍</span>
                    Add filters to refine and analyze your employee data
                  </>
                ) : (
                  <>
                    <span style={{ fontSize: '1.1rem' }}>✨</span>
                    Showing filtered results from your dataset
                  </>
                )}
              </Typography>
            </Box>
          </Box>

          {/* Clear All Button */}
          {filters.length > 0 && (
            <Button
              variant="outlined"
              color="error"
              size="medium"
              startIcon={<X size={18} />}
              onClick={handleClearAll}
              sx={{
                borderRadius: 2,
                textTransform: 'none',
                fontWeight: 600,
                borderWidth: 2,
                px: 2.5,
                py: 1,
                '&:hover': {
                  borderWidth: 2,
                  backgroundColor: 'rgba(211, 47, 47, 0.08)',
                  transform: 'translateY(-1px)',
                  boxShadow: '0 4px 8px rgba(211, 47, 47, 0.2)',
                },
                transition: 'all 0.2s ease',
              }}
            >
              Clear All
            </Button>
          )}
        </Box>

        {/* Decorative Divider */}
        <Box
          sx={{
            height: 3,
            background: 'linear-gradient(90deg, #1976d2 0%, #42a5f5 50%, transparent 100%)',
            borderRadius: 2,
            opacity: 0.6,
          }}
        />
      </Box>

      {/* Filter List */}
      <Stack spacing={2} sx={{ mb: 3 }}>
        {filters.length === 0 ? (
          <Box
            sx={{
              p: 4,
              textAlign: 'center',
              color: 'text.secondary',
              backgroundColor: '#f5f7fa',
              borderRadius: 2,
              border: '2px dashed',
              borderColor: 'divider',
            }}
          >
            <Typography variant="body1" fontWeight="500" color="text.primary" gutterBottom>
              No Active Filters
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Click "Add Filter" below to start filtering your employee data
            </Typography>
          </Box>
        ) : (
          filters.map((filter, index) => (
            <Box key={filter.id}>
              {index > 0 && (
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    my: 1,
                  }}
                >
                  <Box
                    sx={{
                      px: 2,
                      py: 0.5,
                      backgroundColor: 'primary.main',
                      color: 'white',
                      borderRadius: 1,
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      letterSpacing: '0.5px',
                    }}
                  >
                    AND
                  </Box>
                </Box>
              )}
              <FilterRow
                filter={filter}
                onUpdate={(updatedFilter) => handleUpdateFilter(filter.id, updatedFilter)}
                onRemove={() => handleRemoveFilter(filter.id)}
              />
            </Box>
          ))
        )}
      </Stack>

      {/* Add Filter Button */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Button
          variant="contained"
          color="primary"
          size="large"
          startIcon={<Plus size={20} />}
          onClick={handleAddFilter}
          sx={{
            borderRadius: 2,
            px: 3,
            py: 1.5,
            textTransform: 'none',
            fontWeight: 600,
            boxShadow: 2,
            '&:hover': {
              boxShadow: 4,
            },
          }}
        >
          Add Filter
        </Button>

        {filters.length > 0 && (
          <Box
            sx={{
              px: 2,
              py: 1,
              backgroundColor: '#e3f2fd',
              borderRadius: 2,
              border: '1px solid',
              borderColor: '#90caf9',
              display: 'flex',
              alignItems: 'center',
              gap: 1,
            }}
          >
            <Typography variant="caption" color="primary.dark" fontWeight="500">
              💡 All filters must match (AND logic)
            </Typography>
          </Box>
        )}
      </Box>
    </Paper>
  );
};
