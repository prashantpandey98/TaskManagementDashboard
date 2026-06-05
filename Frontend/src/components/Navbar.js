import { AppBar, Toolbar, Typography, IconButton, Button, Box } from '@mui/material';
import { DarkMode, LightMode, CheckCircle } from '@mui/icons-material';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useNavigate } from 'react-router-dom';
import { COMMON } from '../utils/strings';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { dark, toggle } = useTheme();
  const navigate = useNavigate();

  const handleLogout = () => { logout(); navigate('/login'); };

  return (
    <AppBar position="sticky" color="default" elevation={1}>
      <Toolbar sx={{ justifyContent: 'space-between' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, cursor: 'pointer' }} onClick={() => navigate('/')}>
          <CheckCircle sx={{color: dark ? '#fff' : '#4f46e5'}} />
          <Typography variant="h6" fontWeight={700} sx={{color: dark ? '#fff' : '#4f46e5'}}>TaskFlow</Typography>
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <IconButton onClick={toggle} size="small">
            {dark ? <LightMode /> : <DarkMode />}
          </IconButton>
          {user && (
            <>
              <Typography variant="body2" color="text.secondary" sx={{ display: { xs: 'none', sm: 'block' } }}>
                {user.name}
              </Typography>
              <Button
                variant="contained"
                size="small"
                onClick={handleLogout}
                sx={{ color: '#fff', borderColor: dark ? '#fff' : '#4f46e5' }}
              >
                {COMMON.LOGOUT}
              </Button>
            </>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
}
