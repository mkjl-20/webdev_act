// src/components/UserTable.jsx
import * as React from 'react';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import TableSortLabel from '@mui/material/TableSortLabel';
import Paper from '@mui/material/Paper';
import TablePagination from '@mui/material/TablePagination';

const rows = [
  { name: 'Arlecchino', role: 'DPS', level: 90 },
  { name: 'Nefer', role: 'DPS', level: 90 },
  { name: 'Bennett', role: 'Support', level: 90 },
  { name: 'Jean', role: 'Healer', level: 90 },
  { name: 'Yelan', role: 'Sub-DPS', level: 90 },
  { name: 'Kazuha', role: 'Support', level: 90 },
  { name: 'Navia', role: 'DPS', level: 90 },
  { name: 'Xilonen', role: 'Support', level: 90 },
  { name: 'Qiqi', role: 'Healer', level: 90 },
  { name: 'Emilie', role: 'Sub-DPS', level: 90 },
  { name: 'Alhaitham', role: 'DPS', level: 90 },
  { name: 'Sagonomiya Kokomi', role: 'Healer', level: 90 }
];

export default function UserTable() {
  const [orderBy, setOrderBy] = React.useState('name');
  const [order, setOrder] = React.useState('asc');
  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(3);

  const handleSort = (property) => {
    const isAsc = orderBy === property && order === 'asc';
    setOrder(isAsc ? 'desc' : 'asc');
    setOrderBy(property);
  };

  const sortedRows = [...rows].sort((a, b) =>
    order === 'asc'
      ? a[orderBy].localeCompare(b[orderBy])
      : b[orderBy].localeCompare(a[orderBy])
  );

  const paginatedRows = sortedRows.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

  return (
    <Paper sx={{
      width: '100%',
      mb: 2,
      bgcolor: '#23263a',
      color: '#e3e7f1',
      borderRadius: 2,
      boxShadow: 3,
      border: '1px solid #2446a6'
    }}>
      <TableContainer>
        <Table>
          <TableHead>
            <TableRow sx={{ bgcolor: '#181b2b' }}>
              <TableCell sx={{ color: '#f9c661', fontWeight: 700 }}>
                <TableSortLabel
                  active={orderBy === 'name'}
                  direction={orderBy === 'name' ? order : 'asc'}
                  onClick={() => handleSort('name')}
                  sx={{
                    color: '#f9c661',
                    '&.Mui-active': { color: '#f9c661' }
                  }}
                >
                  Name
                </TableSortLabel>
              </TableCell>
              <TableCell sx={{ color: '#f9c661', fontWeight: 700 }}>
                <TableSortLabel
                  active={orderBy === 'role'}
                  direction={orderBy === 'role' ? order : 'asc'}
                  onClick={() => handleSort('role')}
                  sx={{
                    color: '#f9c661',
                    '&.Mui-active': { color: '#f9c661' }
                  }}
                >
                  Role
                </TableSortLabel>
              </TableCell>
              <TableCell sx={{ color: '#f9c661', fontWeight: 700 }}>
                Level
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {paginatedRows.map((row, idx) => {
              const absoluteRank = page * rowsPerPage + idx + 1;
              return (
                <TableRow
                  key={absoluteRank}
                  sx={{
                    '&:nth-of-type(odd)': { bgcolor: '#181b2b' },
                    '&:nth-of-type(even)': { bgcolor: '#23263a' },
                    borderBottom: '1px solid #2446a6'
                  }}
                >
                  <TableCell sx={{ color: '#e3e7f1' }}>{row.name}</TableCell>
                  <TableCell sx={{ color: '#b4bcc7', fontStyle: 'italic' }}>{row.role}</TableCell>
                  <TableCell sx={{ color: '#f9c661', fontWeight: 600 }}>{row.level}</TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>
      <TablePagination
        component="div"
        count={rows.length}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={(_e, newPage) => setPage(newPage)}
        onRowsPerPageChange={(e) => { setRowsPerPage(parseInt(e.target.value, 10)); setPage(0); }}
        rowsPerPageOptions={[3, 5]}
        sx={{
          bgcolor: '#181b2b',
          color: '#f9c661',
          borderBottomLeftRadius: 8,
          borderBottomRightRadius: 8,
          '.MuiTablePagination-selectLabel': { color: '#e3e7f1' },
          '.MuiTablePagination-displayedRows': { color: '#e3e7f1' }
        }}
      />
    </Paper>
  );
}
