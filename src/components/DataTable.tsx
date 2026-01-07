import React, { useMemo, useState } from 'react';
import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TableSortLabel,
  Typography,
  Box,
  Chip,
} from '@mui/material';
import { Employee } from '../types';

interface DataTableProps {
  data: Employee[];
  totalRecords: number;
}

type SortOrder = 'asc' | 'desc';
type SortableField = keyof Employee;

export const DataTable: React.FC<DataTableProps> = ({ data, totalRecords }) => {
  const [orderBy, setOrderBy] = useState<SortableField>('id');
  const [order, setOrder] = useState<SortOrder>('asc');

  const handleSort = (field: SortableField) => {
    const isAsc = orderBy === field && order === 'asc';
    setOrder(isAsc ? 'desc' : 'asc');
    setOrderBy(field);
  };

  const sortedData = useMemo(() => {
    return [...data].sort((a, b) => {
      let aValue = a[orderBy];
      let bValue = b[orderBy];

      // Handle nested objects
      if (orderBy === 'address') {
        aValue = a.address.city;
        bValue = b.address.city;
      }

      // Handle arrays
      if (Array.isArray(aValue) && Array.isArray(bValue)) {
        aValue = aValue.length;
        bValue = bValue.length;
      }

      // Handle strings
      if (typeof aValue === 'string' && typeof bValue === 'string') {
        return order === 'asc'
          ? aValue.localeCompare(bValue)
          : bValue.localeCompare(aValue);
      }

      // Handle numbers and dates
      if (aValue < bValue) return order === 'asc' ? -1 : 1;
      if (aValue > bValue) return order === 'asc' ? 1 : -1;
      return 0;
    });
  }, [data, order, orderBy]);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(value);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <Paper elevation={2}>
      <Box sx={{ p: 2, borderBottom: '1px solid', borderColor: 'divider' }}>
        <Typography variant="h6" component="h2">
          Employee Data
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Showing {data.length} of {totalRecords} records
        </Typography>
      </Box>

      <TableContainer sx={{ maxHeight: 600, overflowX: 'auto' }}>
        <Table stickyHeader size="small" sx={{ minWidth: 1200 }}>
          <TableHead>
            <TableRow>
              <TableCell>
                <TableSortLabel
                  active={orderBy === 'id'}
                  direction={orderBy === 'id' ? order : 'asc'}
                  onClick={() => handleSort('id')}
                >
                  ID
                </TableSortLabel>
              </TableCell>
              <TableCell>
                <TableSortLabel
                  active={orderBy === 'name'}
                  direction={orderBy === 'name' ? order : 'asc'}
                  onClick={() => handleSort('name')}
                >
                  Name
                </TableSortLabel>
              </TableCell>
              <TableCell>
                <TableSortLabel
                  active={orderBy === 'email'}
                  direction={orderBy === 'email' ? order : 'asc'}
                  onClick={() => handleSort('email')}
                >
                  Email
                </TableSortLabel>
              </TableCell>
              <TableCell>
                <TableSortLabel
                  active={orderBy === 'department'}
                  direction={orderBy === 'department' ? order : 'asc'}
                  onClick={() => handleSort('department')}
                >
                  Department
                </TableSortLabel>
              </TableCell>
              <TableCell>Role</TableCell>
              <TableCell align="right">
                <TableSortLabel
                  active={orderBy === 'salary'}
                  direction={orderBy === 'salary' ? order : 'asc'}
                  onClick={() => handleSort('salary')}
                >
                  Salary
                </TableSortLabel>
              </TableCell>
              <TableCell>
                <TableSortLabel
                  active={orderBy === 'joinDate'}
                  direction={orderBy === 'joinDate' ? order : 'asc'}
                  onClick={() => handleSort('joinDate')}
                >
                  Join Date
                </TableSortLabel>
              </TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Skills</TableCell>
              <TableCell>Location</TableCell>
              <TableCell align="right">
                <TableSortLabel
                  active={orderBy === 'projects'}
                  direction={orderBy === 'projects' ? order : 'asc'}
                  onClick={() => handleSort('projects')}
                >
                  Projects
                </TableSortLabel>
              </TableCell>
              <TableCell align="right">
                <TableSortLabel
                  active={orderBy === 'performanceRating'}
                  direction={orderBy === 'performanceRating' ? order : 'asc'}
                  onClick={() => handleSort('performanceRating')}
                >
                  Rating
                </TableSortLabel>
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {sortedData.length === 0 ? (
              <TableRow>
                <TableCell colSpan={12} align="center" sx={{ py: 4 }}>
                  <Typography variant="body1" color="text.secondary">
                    No results found
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Try adjusting your filters
                  </Typography>
                </TableCell>
              </TableRow>
            ) : (
              sortedData.map((employee) => (
                <TableRow key={employee.id} hover>
                  <TableCell>{employee.id}</TableCell>
                  <TableCell>
                    <Typography variant="body2" fontWeight="medium">
                      {employee.name}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2" color="text.secondary">
                      {employee.email}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Chip label={employee.department} size="small" variant="outlined" />
                  </TableCell>
                  <TableCell>{employee.role}</TableCell>
                  <TableCell align="right">
                    <Typography variant="body2" fontWeight="medium">
                      {formatCurrency(employee.salary)}
                    </Typography>
                  </TableCell>
                  <TableCell>{formatDate(employee.joinDate)}</TableCell>
                  <TableCell>
                    <Chip
                      label={employee.isActive ? 'Active' : 'Inactive'}
                      size="small"
                      color={employee.isActive ? 'success' : 'default'}
                    />
                  </TableCell>
                  <TableCell>
                    <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap', maxWidth: 200 }}>
                      {employee.skills.slice(0, 2).map((skill) => (
                        <Chip key={skill} label={skill} size="small" sx={{ height: 20 }} />
                      ))}
                      {employee.skills.length > 2 && (
                        <Chip
                          label={`+${employee.skills.length - 2}`}
                          size="small"
                          sx={{ height: 20 }}
                        />
                      )}
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2">
                      {employee.address.city}, {employee.address.state}
                    </Typography>
                  </TableCell>
                  <TableCell align="right">{employee.projects}</TableCell>
                  <TableCell align="right">
                    <Chip
                      label={employee.performanceRating.toFixed(1)}
                      size="small"
                      color={employee.performanceRating >= 4.5 ? 'success' : 'default'}
                    />
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  );
};
