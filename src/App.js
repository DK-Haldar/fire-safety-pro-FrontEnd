import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';

import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import Box from '@mui/material/Box';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Container from '@mui/material/Container';
import Button from '@mui/material/Button';

import DashboardIcon from '@mui/icons-material/Dashboard';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import PeopleIcon from '@mui/icons-material/People';
import CategoryIcon from '@mui/icons-material/Category';
import BuildIcon from '@mui/icons-material/Build';

const drawerWidth = 240;

const theme = createTheme({
  palette: {
    primary: { main: '#FF6B6B' },
  },
});

// Dummy Pages
const Dashboard = () => <Typography variant="h4">Dashboard</Typography>;
const Orders = () => <Typography variant="h4">Orders</Typography>;
const Users = () => <Typography variant="h4">Users</Typography>;
const Products = () => <Typography variant="h4">Products</Typography>;
const Services = () => <Typography variant="h4">Services</Typography>;

// Login Screen
const Login = ({ onLogin }) => {
  const handleLogin = () => {
    localStorage.setItem('adminToken', 'demo');
    onLogin('demo');
  };

  return (
    <Box sx={{
      display:'flex',
      justifyContent:'center',
      alignItems:'center',
      height:'100vh',
      bgcolor:'#FF6B6B'
    }}>
      <Box sx={{ bgcolor:'white', p:4, borderRadius:2 }}>
        <Typography variant="h5" mb={2}>Admin Login</Typography>
        <Button variant="contained" onClick={handleLogin}>
          Login
        </Button>
      </Box>
    </Box>
  );
};

function App() {
  const [token, setToken] = useState(localStorage.getItem('adminToken'));

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    setToken(null);
  };

  if (!token) return <Login onLogin={setToken} />;

  const menuItems = [
    { text: 'Dashboard', icon: <DashboardIcon />, path: '/' },
    { text: 'Orders', icon: <ShoppingCartIcon />, path: '/orders' },
    { text: 'Users', icon: <PeopleIcon />, path: '/users' },
    { text: 'Products', icon: <CategoryIcon />, path: '/products' },
    { text: 'Services', icon: <BuildIcon />, path: '/services' },
  ];

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <Box sx={{ display: 'flex' }}>

          {/* TOP BAR */}
          <AppBar position="fixed">
            <Toolbar>
              <Typography sx={{ flexGrow: 1 }}>
                🔥 Fire Safety Admin
              </Typography>
              <Button color="inherit" onClick={handleLogout}>
                Logout
              </Button>
            </Toolbar>
          </AppBar>

          {/* SIDEBAR */}
          <Drawer
            variant="permanent"
            sx={{
              width: drawerWidth,
              '& .MuiDrawer-paper': { width: drawerWidth }
            }}
          >
            <Toolbar />
            <List>
              {menuItems.map((item) => (
                <ListItemButton
                  key={item.text}
                  component={Link}
                  to={item.path}
                >
                  <ListItemIcon>{item.icon}</ListItemIcon>
                  <ListItemText primary={item.text} />
                </ListItemButton>
              ))}
            </List>
          </Drawer>

          {/* MAIN */}
          <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
            <Toolbar />
            <Container>
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/orders" element={<Orders />} />
                <Route path="/users" element={<Users />} />
                <Route path="/products" element={<Products />} />
                <Route path="/services" element={<Services />} />
              </Routes>
            </Container>
          </Box>

        </Box>
      </Router>
    </ThemeProvider>
  );
}

export default App;
