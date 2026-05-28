import { useState, useEffect } from 'react';
import { Dialog, DialogTitle, DialogContent, DialogActions, TextField, MenuItem, Button, Stack, IconButton } from '@mui/material';
import { Close } from '@mui/icons-material';
import { validateTaskForm } from '../utils';
import { TASKS, COMMON, PLACEHOLDERS } from '../utils/strings';
import { PRIORITY_OPTIONS } from '../utils/constants';

export default function TaskForm({ task, onSubmit, onClose }) {
  const [form, setForm] = useState({ title: '', description: '', priority: 'medium', dueDate: '' });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (task) {
      setForm({
        title: task.title,
        description: task.description || '',
        priority: task.priority,
        dueDate: task.dueDate ? task.dueDate.split('T')[0] : ''
      });
    }
  }, [task]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validateTaskForm(form);
    setErrors(errs);
    if (Object.keys(errs).length) return;
    onSubmit(form);
  };

  return (
    <Dialog open onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        {task ? TASKS.EDIT_TASK : TASKS.NEW_TASK}
        <IconButton onClick={onClose} size="small"><Close /></IconButton>
      </DialogTitle>
      <form onSubmit={handleSubmit}>
        <DialogContent>
          <Stack spacing={2}>
            <TextField
              label="Title"
              required
              fullWidth
              value={form.title}
              onChange={e => setForm({ ...form, title: e.target.value })}
              error={!!errors.title}
              helperText={errors.title}
              placeholder={PLACEHOLDERS.TASK_TITLE}
            />
            <TextField
              label="Description"
              fullWidth
              multiline
              rows={3}
              value={form.description}
              onChange={e => setForm({ ...form, description: e.target.value })}
              placeholder={PLACEHOLDERS.TASK_DESC}
            />
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
              <TextField
                label="Priority"
                select
                fullWidth
                value={form.priority}
                onChange={e => setForm({ ...form, priority: e.target.value })}
              >
                {PRIORITY_OPTIONS.map(p => (
                  <MenuItem key={p} value={p}>{p.charAt(0).toUpperCase() + p.slice(1)}</MenuItem>
                ))}
              </TextField>
              <TextField
                label="Due Date"
                type="date"
                fullWidth
                value={form.dueDate}
                onChange={e => setForm({ ...form, dueDate: e.target.value })}
                InputLabelProps={{ shrink: true }}
                inputProps={{ min: new Date().toISOString().split('T')[0] }}
              />
            </Stack>
          </Stack>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={onClose} variant="outlined">{COMMON.CANCEL}</Button>
          <Button type="submit" variant="contained">{task ? COMMON.UPDATE : COMMON.CREATE}</Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
