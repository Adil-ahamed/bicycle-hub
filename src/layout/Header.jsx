import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Container,
  IconButton,
  Drawer,
  Box,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";

import { Icon } from "@iconify/react";

export default function Header() {
  const navigate = useNavigate();
  const theme = useTheme();
  const [open, setOpen] = useState(false);

  const isDesktop = useMediaQuery(theme.breakpoints.up("md"));

  const menuItems = [
    { number: "01", label: "HOME", href: "#" },
    { number: "02", label: "ABOUT US", href: "#" },
    { number: "03", label: "SERVICES", href: "#" },
  ];

  return (
    <Container maxWidth="lg" sx={{ py: 1.5 }}>
      <header>
        <nav className="navbar">
          {/* Logo */}
          <div className="logo-container">
            <img
              src="/images/logo.png"
              alt="123 Logo"
              width={isDesktop ? 250 : 150}
              style={{ height: "auto" }}
            />
          </div>

          {/* Desktop Menu */}
          <ul className="nav-links">
            {isDesktop && (
              <li>
                <a  onClick={()=>navigate('/')} className="active">
                  Home
                </a>
              </li>
            )}
            {isDesktop && (
              <li>
                <a  onClick={()=>navigate('/about-us')}>About Us</a>
              </li>
            )}
            {isDesktop && (
              <li>
                <a >Services</a>
              </li>
            )}
            <li>
              <IconButton
                sx={{
                  display: { sm: "block", md: "none" },
                }}
                onClick={() => setOpen(true)}
              >
                <Icon
                  icon="line-md:close-to-menu-alt-transition"
                  style={{ fontSize: 38, color: "#fff" }}
                />
              </IconButton>
            </li>
            {isDesktop && (
              <li>
                <button className="btn-contact">Contact Us</button>
              </li>
            )}
          </ul>

          {/* Mobile Hamburger */}
        </nav>

        {/* Fullscreen Drawer */}
        <Drawer
          anchor="right"
          open={open}
          onClose={() => setOpen(false)}
          PaperProps={{
            sx: {
              backgroundColor: "rgba(0, 0, 0, 0.8)",
              backdropFilter: "blur(5px)",
              width: "100%",
              color: "#C6FF00",
            },
          }}
        >
          <Box p={3} display="flex" flexDirection="column" height="100%">
            {/* Close Icon */}
            <Box display="flex" justifyContent="flex-end">
              <IconButton
                onClick={() => setOpen(false)}
                sx={{ color: "white" }}
              >
                <Icon
                  icon="line-md:menu-to-close-alt-transition"
                  style={{ fontSize: 30, color: "#fff" }}
                />
              </IconButton>
            </Box>

            {/* Location */}
            <Box mb={6} textAlign="center">
              <Typography
                variant="subtitle2"
                sx={{ color: "#C6FF00", fontWeight: "bold" }}
              >
                Location
              </Typography>
              <Typography variant="body2" sx={{ color: "#ccc" }}>
                Alathiyur, TIRUR
              </Typography>
            </Box>

            {/* Menu Items */}
            <Box flexGrow={1}>
              {menuItems.map((item) => (
                <Box
                  key={item.number}
                  mb={4}
                  component="a"
                  href={item.href}
                  sx={{
                    textAlign: "center",
                    textDecoration: "none",
                    color: "#C6FF00",
                    display: "flex",
                    alignItems: "stretch",
                    gap: 2,
                    justifyContent: "center",
                  }}
                >
                  <Typography variant="h4">{item.number} </Typography>
                  <Typography
                    variant="h4"
                    sx={{
                      fontWeight: "bold",
                      // mt: 0.5,
                      letterSpacing: 1,
                    }}
                  >
                    {" "}
                    {item.label}
                  </Typography>
                </Box>
              ))}
            </Box>

            {/* Contact Button */}
            <Box textAlign="center" pb={2}>
              <button className="btn-contact" style={{ fontSize: "1rem" }}>
                Contact Us
              </button>
            </Box>
          </Box>
        </Drawer>
      </header>
    </Container>
  );
}
