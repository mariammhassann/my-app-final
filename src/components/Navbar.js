import React from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemText,
  Menu,
  MenuItem
} from '@mui/material';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import SettingsIcon from '@mui/icons-material/Settings';
import LogoutIcon from '@mui/icons-material/Logout';
import MenuIcon from '@mui/icons-material/Menu';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../redux/features/authSlice';
import './../assets/Navbar.css';
import { useTranslation } from 'react-i18next';
import 'i18next';

function Navbar() {
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [menuAnchor, setMenuAnchor] = React.useState(null);
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);

  const { t, i18n } = useTranslation();

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleMenuOpen = (event) => {
    setMenuAnchor(event.currentTarget);
  };

  const handleMenuClose = () => {
    setMenuAnchor(null);
  };

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
    document.body.dir = lng === 'ar' ? 'rtl' : 'ltr';
  };

  const navLinks = [
    { title: t('home'), path: '/' },
    { title: t('about'), path: '/about' },
    { title: t('contact'), path: '/contact' }, 
       { title: t('posts'), path: '/posts' },
        { title: t('users'), path: '/users' },

  ];

  return (
    <>
      <AppBar position="static" className="navbar">
        <Toolbar className="toolbar">
          <Typography
            variant="h6"
            component={Link}
            to="/"
            className="logo"
          >
            {t('welcome')}
          </Typography>

          <div className="desktop-nav">
            {navLinks.map((item) => (
              <Button key={item.title} component={Link} to={item.path} className="nav-button">
                {item.title}
              </Button>
            ))}

            {user ? (
              <>
                <Button
                  onClick={handleMenuOpen}
                  className="nav-button hello-btn"
                >
                  👋 {t('hello')}, {user.name}
                </Button>

                <Menu
                  anchorEl={menuAnchor}
                  open={Boolean(menuAnchor)}
                  onClose={handleMenuClose}
                >
                  <MenuItem onClick={handleMenuClose}>
                    <AccountCircleIcon fontSize="small" style={{ marginRight: 8 }} />
                    {t('profile')}
                  </MenuItem>
                  <MenuItem onClick={handleMenuClose}>
                    <SettingsIcon fontSize="small" style={{ marginRight: 8 }} />
                    {t('settings')}
                  </MenuItem>
                  <MenuItem onClick={() => { dispatch(logout()); handleMenuClose(); }}>
                    <LogoutIcon fontSize="small" style={{ marginRight: 8, color: 'red' }} />
                    {t('logout')}
                  </MenuItem>
                </Menu>
              </>
            ) : (
              <>
                <Button component={Link} to="/login" className="nav-button">
                  {t('login')}
                </Button>
               
              </>
            )}

            <Button onClick={() => changeLanguage('en')} className="lang-btn">EN</Button>
            <Button onClick={() => changeLanguage('ar')} className="lang-btn">AR</Button>
          </div>

          <IconButton
            edge="end"
            className="menu-icon"
            onClick={handleDrawerToggle}
          >
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </AppBar>

      {/* Drawer للموبايل */}
      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        className="mobile-drawer"
      >
        <List>
          {navLinks.map((item) => (
            <ListItem
              button
              key={item.title}
              component={Link}
              to={item.path}
              onClick={handleDrawerToggle}
            >
              <ListItemText primary={item.title} />
            </ListItem>
          ))}

          {user ? (
            <>
              <ListItem button>
                <AccountCircleIcon fontSize="small" style={{ marginRight: 8 }} />
                <ListItemText primary={t('profile')} />
              </ListItem>
              <ListItem button>
                <SettingsIcon fontSize="small" style={{ marginRight: 8 }} />
                <ListItemText primary={t('settings')} />
              </ListItem>
              <ListItem button onClick={() => { dispatch(logout()); handleDrawerToggle(); }}>
                <LogoutIcon fontSize="small" style={{ marginRight: 8, color: 'red' }} />
                <ListItemText primary={t('logout')} />
              </ListItem>
            </>
          ) : (
            <>
              <ListItem button component={Link} to="/login" onClick={handleDrawerToggle}>
                <ListItemText primary={t('login')} />
              </ListItem>
            
            </>
          )}
        </List>
      </Drawer>
    </>
  );
}

export default Navbar;
