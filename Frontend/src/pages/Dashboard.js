import { useState, useEffect, useCallback, useMemo } from 'react';
import { Box, Typography, Button, TextField, Grid, Pagination, CircularProgress, Paper, InputAdornment, Alert, Chip, Stack } from '@mui/material';
import { Add, Search } from '@mui/icons-material';
import { taskAPI } from '../services/api';
import TaskCard from '../components/TaskCard';
import TaskForm from '../components/TaskForm';
import { debounce, capitalize } from '../utils';
import { TASKS } from '../utils/strings';
import { TASKS_PER_PAGE, FILTER_OPTIONS, SEARCH_DEBOUNCE_MS } from '../utils/constants';

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editTask, setEditTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchTasks = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const params = { page, limit: TASKS_PER_PAGE, status: filter };
      if (searchQuery) params.search = searchQuery;
      const res = await taskAPI.getAll(params);
      setTasks(res.data.tasks);
      setTotal(res.data.total);
      setPages(res.data.pages);
    } catch {
      setError(TASKS.FETCH_FAILED);
    } finally {
      setLoading(false);
    }
  }, [page, filter, searchQuery]);

  useEffect(() => { fetchTasks(); }, [fetchTasks]);

  const debouncedSearch = useMemo(
    () => debounce((value) => { setSearchQuery(value); setPage(1); }, SEARCH_DEBOUNCE_MS),
    []
  );

  const handleSearchChange = (e) => {
    setSearch(e.target.value);
    debouncedSearch(e.target.value);
  };

  const handleCreate = async (data) => {
    try { await taskAPI.create(data); setShowForm(false); fetchTasks(); } catch {}
  };

  const handleUpdate = async (data) => {
    try { await taskAPI.update(editTask._id, data); setEditTask(null); fetchTasks(); } catch {}
  };

  const handleToggle = async (id) => {
    try { await taskAPI.toggle(id); fetchTasks(); } catch {}
  };

  const handleDelete = async (id) => {
    if (!window.confirm(TASKS.DELETE_CONFIRM)) return;
    try { await taskAPI.delete(id); fetchTasks(); } catch {}
  };

  return (
    <Box sx={{ maxWidth: 1200, mx: 'auto', p: { xs: 2, md: 4 } }}>
      <Box display="flex" justifyContent="space-between" alignItems="center" flexWrap="wrap" gap={2} mb={3}>
        <Box>
          <Typography variant="h4" fontWeight={700}>{TASKS.MY_TASKS}</Typography>
          <Typography variant="body2" color="text.secondary">{total} task{total !== 1 ? 's' : ''} total</Typography>
        </Box>
        <Button variant="contained" startIcon={<Add />} onClick={() => setShowForm(true)}>{TASKS.NEW_TASK}</Button>
      </Box>

      <Box display="flex" flexWrap="wrap" gap={2} mb={3} alignItems="center">
        <TextField
          size="small"
          placeholder={TASKS.SEARCH_PLACEHOLDER}
          value={search}
          onChange={handleSearchChange}
          sx={{ minWidth: 250, flex: { xs: '1 1 100%', sm: '0 1 auto' } }}
          InputProps={{ startAdornment: <InputAdornment position="start"><Search /></InputAdornment> }}
        />
        <Stack direction="row" spacing={1}>
          {FILTER_OPTIONS.map(f => (
            <Chip
              key={f}
              label={capitalize(f)}
              onClick={() => { setFilter(f); setPage(1); }}
              color={filter === f ? 'primary' : 'default'}
              variant={filter === f ? 'filled' : 'outlined'}
              sx={{
                fontWeight: 600,
                px: 1,
                cursor: 'pointer',
                '&:hover': { boxShadow: 2 },
              }}
            />
          ))}
        </Stack>
      </Box>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

      {loading ? (
        <Box display="flex" justifyContent="center" mt={6}><CircularProgress /></Box>
      ) : tasks.length === 0 ? (
        <Paper variant="outlined" sx={{ p: 6, textAlign: 'center', borderStyle: 'dashed' }}>
          <Typography color="text.secondary">{TASKS.NO_TASKS}</Typography>
        </Paper>
      ) : (
        <>
          <Grid container spacing={2}>
            {tasks.map(task => (
              <Grid item xs={12} sm={6} md={4} key={task._id}>
                <TaskCard task={task} onToggle={handleToggle} onEdit={setEditTask} onDelete={handleDelete} />
              </Grid>
            ))}
          </Grid>
          {pages > 1 && (
            <Box display="flex" justifyContent="center" mt={4}>
              <Pagination count={pages} page={page} onChange={(_, val) => setPage(val)} color="primary" />
            </Box>
          )}
        </>
      )}

      {showForm && <TaskForm onSubmit={handleCreate} onClose={() => setShowForm(false)} />}
      {editTask && <TaskForm task={editTask} onSubmit={handleUpdate} onClose={() => setEditTask(null)} />}
    </Box>
  );
}
