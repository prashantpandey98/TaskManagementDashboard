import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Box, Card, CardContent, TextField, Button, Typography, Alert } from '@mui/material';
import { useAuth } from '../context/AuthContext';
import { validateLoginForm } from '../utils';
import { AUTH, PLACEHOLDERS } from '../utils/strings';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError('');
    const errs = validateLoginForm(form);
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setLoading(true);
    try {
      await login(form);
      navigate('/');
    } catch (err) {
      const status = err.response?.status;
      const message = err.response?.data?.message;
      if (status === 404) {
        setErrors({ email: message });
        setApiError(AUTH.ACCOUNT_NOT_FOUND);
      } else if (status === 401) {
        setErrors({ password: message });
        setApiError(AUTH.INCORRECT_PASSWORD);
      } else {
        setApiError(message || AUTH.LOGIN_FAILED);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box display="flex" alignItems="center" justifyContent="center" minHeight="calc(100vh - 64px)" px={2}>
      <Card sx={{ maxWidth: 420, width: '100%' }} elevation={3}>
        <CardContent sx={{ p: 4 }}>
          <Typography variant="h5" fontWeight={700} gutterBottom>{AUTH.WELCOME_BACK}</Typography>
          <Typography variant="body2" color="text.secondary" mb={3}>{AUTH.SIGN_IN_SUBTITLE}</Typography>
          {apiError && <Alert severity="error" sx={{ mb: 2 }}>{apiError}</Alert>}
          <form onSubmit={handleSubmit}>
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
            <Button type="submit" variant="contained" fullWidth size="large" sx={{ mt: 2 }} disabled={loading}>
              {loading ? AUTH.SIGNING_IN : AUTH.SIGN_IN}
            </Button>
          </form>
          <Typography variant="body2" textAlign="center" mt={2}>
            {AUTH.NO_ACCOUNT} <Link to="/signup" style={{ color: '#4f46e5', textDecoration: 'none' }}>{AUTH.SIGN_UP_LINK}</Link>
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
}
