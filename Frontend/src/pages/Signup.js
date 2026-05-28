import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Box, Card, CardContent, TextField, Button, Typography, Alert } from '@mui/material';
import { useAuth } from '../context/AuthContext';
import { validateSignupForm } from '../utils';
import { AUTH, PLACEHOLDERS } from '../utils/strings';

export default function Signup() {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [loading, setLoading] = useState(false);
  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError('');
    const errs = validateSignupForm(form);
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setLoading(true);
    try {
      await signup({ name: form.name, email: form.email, password: form.password });
      navigate('/');
    } catch (err) {
      setApiError(err.response?.data?.message || AUTH.SIGNUP_FAILED);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box display="flex" alignItems="center" justifyContent="center" minHeight="calc(100vh - 64px)" px={2}>
      <Card sx={{ maxWidth: 420, width: '100%' }} elevation={3}>
        <CardContent sx={{ p: 4 }}>
          <Typography variant="h5" fontWeight={700} gutterBottom>{AUTH.CREATE_ACCOUNT}</Typography>
          <Typography variant="body2" color="text.secondary" mb={3}>{AUTH.SIGN_UP_SUBTITLE}</Typography>
          {apiError && <Alert severity="error" sx={{ mb: 2 }}>{apiError}</Alert>}
          <form onSubmit={handleSubmit}>
            <TextField
              label="Name"
              fullWidth
              margin="normal"
              value={form.name}
              onChange={e => setForm({ ...form, name: e.target.value })}
              error={!!errors.name}
              helperText={errors.name}
              placeholder={PLACEHOLDERS.NAME}
            />
            <TextField
              label="Email"
              type="email"
              fullWidth
              margin="normal"
              value={form.email}
              onChange={e => setForm({ ...form, email: e.target.value })}
              error={!!errors.email}
              helperText={errors.email}
              placeholder={PLACEHOLDERS.EMAIL}
            />
            <TextField
              label="Password"
              type="password"
              fullWidth
              margin="normal"
              value={form.password}
              onChange={e => setForm({ ...form, password: e.target.value })}
              error={!!errors.password}
              helperText={errors.password}
              placeholder={PLACEHOLDERS.PASSWORD}
            />
            <TextField
              label="Confirm Password"
              type="password"
              fullWidth
              margin="normal"
              value={form.confirmPassword}
              onChange={e => setForm({ ...form, confirmPassword: e.target.value })}
              error={!!errors.confirmPassword}
              helperText={errors.confirmPassword}
              placeholder={PLACEHOLDERS.PASSWORD}
            />
            <Button type="submit" variant="contained" fullWidth size="large" sx={{ mt: 2 }} disabled={loading}>
              {loading ? AUTH.CREATING : AUTH.CREATE}
            </Button>
          </form>
          <Typography variant="body2" textAlign="center" mt={2}>
            {AUTH.HAS_ACCOUNT} <Link to="/login" style={{ color: '#4f46e5', textDecoration: 'none' }}>{AUTH.SIGN_IN_LINK}</Link>
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
}
