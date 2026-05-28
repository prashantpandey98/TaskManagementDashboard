import { Card, CardContent, CardActions, Typography, Chip, Button, Stack, Box } from '@mui/material';
import { formatDate } from '../utils';

export default function TaskCard({ task, onToggle, onEdit, onDelete }) {
  const priorityColor = { low: 'success', medium: 'warning', high: 'error' };

  return (
    <Card
      variant="outlined"
      sx={{
        minHeight: 200,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        opacity: task.status === 'completed' ? 0.7 : 1,
        transition: 'transform 0.2s, box-shadow 0.2s',
        '&:hover': { transform: 'translateY(-2px)', boxShadow: 4 },
      }}
    >
      <CardContent>
        <Stack direction="row" justifyContent="space-between" alignItems="center" mb={1}>
          <Chip label={task.priority} size="small" color={priorityColor[task.priority]} />
          <Chip
            label={task.status}
            size="small"
            variant="outlined"
            color={task.status === 'completed' ? 'success' : 'warning'}
          />
        </Stack>
        <Typography
          variant="h6"
          fontSize="1.05rem"
          fontWeight={600}
          sx={{ textDecoration: task.status === 'completed' ? 'line-through' : 'none' }}
        >
          {task.title}
        </Typography>
        {task.description && (
          <Typography variant="body2" color="text.secondary" mt={0.5}>{task.description}</Typography>
        )}
        {task.dueDate && (
          <Typography variant="caption" color="text.secondary" mt={0.5} display="block">
            Due: {formatDate(task.dueDate)}
          </Typography>
        )}
      </CardContent>
      <CardActions sx={{ px: 2, pb: 1.5 }}>
        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
          <Button size="small" variant="contained" color="success" onClick={() => onToggle(task._id)}>
            {task.status === 'completed' ? 'Undo' : 'Complete'}
          </Button>
          <Button size="small" variant="contained" color="primary" onClick={() => onEdit(task)}>Edit</Button>
          <Button size="small" variant="contained" color="error" onClick={() => onDelete(task._id)}>Delete</Button>
        </Box>
      </CardActions>
    </Card>
  );
}
