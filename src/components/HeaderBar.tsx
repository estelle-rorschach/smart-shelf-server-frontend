import React, { useEffect, useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  Button,
  Snackbar,
  Alert,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { useNavigate, useLocation } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../store";
import NotificationBell from "./NotificationBell";
import { logout } from "../store/user.actions";
import { Dashboard, Menu as MenuIcon } from "@mui/icons-material";
import SettingsIcon from "@mui/icons-material/Settings";

const HeaderBar: React.FC = () => {
  const [editingShelf, setEditingShelf] = useState<number | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [openNoAccess, setOpenNoAccess] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const user = useSelector((state: RootState) => state.user.user);
  const isLoggedIn = Boolean(user);

  const dispatch = useDispatch();

  useEffect(() => {
    // nếu chưa đăng nhập => vào /login
    if (!isLoggedIn) {
      if (location.pathname !== "/login") navigate("/login");
      return;
    }

    // nếu đã login nhưng không phải admin/manager => show snackbar (không redirect)
    const role = (user?.role || "").toString().toLowerCase();
    const allowed = role === "admin" || role === "manager";
    if (!allowed) {
      setOpenNoAccess(true);
    }
  }, [isLoggedIn, user?.role, navigate, location.pathname]);

  const handleCloseNoAccess = (_?: any, reason?: string) => {
    if (reason === "clickaway") return;
    setOpenNoAccess(false);
  };

  const handleMenuOpen = (e: React.MouseEvent, id: number) => {
  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const handleNavigate = (path: string) => {
    navigate(path);
    setMobileMenuOpen(false);
  };

  const menuItems = [
    { label: "Dashboard", path: "/", icon: <Dashboard /> },
    { label: "Quản lý kệ", path: "/shelf" },
    { label: "Sản phẩm", path: "/products" },
    { label: "Combo", path: "/combo" },
    { label: "Hóa đơn", path: "/receipts" },
    { label: "Nhân sự", path: "/users" },
    { label: "Lịch sử", path: "/history" },
    { label: "Posters", path: "/posters" },
  ];

  return (
    <>
      <AppBar position="fixed">
        <Toolbar>
          {isMobile && (
            <IconButton
              color="inherit"
              edge="start"
              onClick={toggleMobileMenu}
              sx={{ mr: 2 }}
            >
              <MenuIcon />
            </IconButton>
          )}

          <Typography variant="h6" sx={{ display: { xs: 'block', md: 'none' }, flexGrow: 1 }}>
            Smart Shelf
          </Typography>

          {!isMobile && (
            <Box sx={{ flexGrow: 1, display: "flex", alignItems: "center" }}>
              <Button color="inherit" onClick={() => navigate("/")} sx={{ ml: 2 }}>
                <Dashboard />
              </Button>
              <Button color="inherit" onClick={() => navigate("/shelf")} sx={{ ml: 2 }}>
                Quản lý kệ
              </Button>
              <Button color="inherit" onClick={() => navigate("/products")} sx={{ ml: 2 }}>
                Sản phẩm
              </Button>
              <Button color="inherit" onClick={() => navigate("/combo")} sx={{ ml: 2 }}>
                Combo
              </Button>
              <Button color="inherit" onClick={() => navigate("/receipts")} sx={{ ml: 2 }}>
                Hóa đơn
              </Button>
              <Button color="inherit" onClick={() => navigate("/users")} sx={{ ml: 2 }}>
                Nhân sự
              </Button>
              <Button color="inherit" onClick={() => navigate("/history")} sx={{ ml: 2 }}>
                Lịch sử
              </Button>
              <Button color="inherit" onClick={() => navigate("/posters")} sx={{ ml: 2 }}>
                Posters
              </Button>
            </Box>
          )}

          <Box sx={{ ml: "auto", display: "flex", alignItems: "center" }}>
            {isLoggedIn ? (
              <>
                <IconButton color="inherit" onClick={() => navigate("/config")} sx={{ mr: { xs: 0, md: 1 } }}>
                  <SettingsIcon />
                </IconButton>
                <NotificationBell />
                <Typography sx={{ display: { xs: 'none', sm: 'block' } }}>{user?.fullName}</Typography>
                <Button
                  color="inherit"
                  onClick={() => {
                    dispatch(logout() as any);
                    navigate("/login");
                  }}
                  sx={{ ml: { xs: 1, md: 2 }, display: { xs: 'none', sm: 'inline-flex' } }}
                >
                  Đăng xuất
                </Button>
              </>
            ) : (
              <Button color="inherit" onClick={() => navigate("/login")} sx={{ ml: 2 }}>
                Đăng nhập
              </Button>
            )}
          </Box>
        </Toolbar>
      </AppBar>

      {/* Mobile Drawer Menu */}
      <Drawer
        anchor="left"
        open={mobileMenuOpen}
        onClose={toggleMobileMenu}
      >
        <Box sx={{ width: 250 }} role="presentation">
          <List>
            {menuItems.map((item) => (
              <ListItem key={item.path} disablePadding>
                <ListItemButton onClick={() => handleNavigate(item.path)}>
                  {item.icon && <Box sx={{ mr: 2 }}>{item.icon}</Box>}
                  <ListItemText primary={item.label} />
                </ListItemButton>
              </ListItem>
            ))}
            {isLoggedIn && (
              <>
                <ListItem disablePadding>
                  <ListItemButton onClick={() => handleNavigate("/config")}>
                    <Box sx={{ mr: 2 }}><SettingsIcon /></Box>
                    <ListItemText primary="Cài đặt" />
                  </ListItemButton>
                </ListItem>
                <ListItem disablePadding>
                  <ListItemButton
                    onClick={() => {
                      dispatch(logout() as any);
                      navigate("/login");
                      setMobileMenuOpen(false);
                    }}
                  >
                    <ListItemText primary="Đăng xuất" />
                  </ListItemButton>
                </ListItem>
              </>
            )}
          </List>
        </Box>
      </Drawe/Box>
          </Box>
        </Toolbar>
      </AppBar>

      <Snackbar
        open={openNoAccess}
        autoHideDuration={4000}
        onClose={handleCloseNoAccess}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert onClose={handleCloseNoAccess} severity="error" sx={{ width: "100%" }}>
          Bạn không có quyền truy cập
        </Alert>
      </Snackbar>

      <Box sx={{ pt: "64px" }} />
    </>
  );
};

export default HeaderBar;
