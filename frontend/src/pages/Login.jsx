import React, { useState } from "react";
import { Box, Typography, TextField, Button } from "@mui/material";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import bgImage from "../assets/hotel-bg.jpg";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", { email, password });
      localStorage.setItem("token", res.data.token);
      navigate("/dashboard");
    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <Box
      sx={{
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        color: "#fff",
        textAlign: "center",
        px: 2,
      }}
    >
      <Typography variant="h2" sx={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, textShadow: "2px 2px 8px rgba(0,0,0,0.7)", mb: 2 }}>
        Welcome Home
      </Typography>
      <Typography variant="h5" sx={{ fontFamily: "'Playfair Display', serif", fontWeight: 400, textShadow: "1px 1px 6px rgba(0,0,0,0.6)", mb: 4 }}>
        Your Suite Awaits
      </Typography>

      <Box component="form" sx={{ display: "flex", flexDirection: "column", gap: 2, width: "100%", maxWidth: "400px", backgroundColor: "rgba(0,0,0,0.5)", p: 4, borderRadius: 2 }} onSubmit={handleSubmit}>
        <TextField label="Email" variant="filled" fullWidth value={email} onChange={(e) => setEmail(e.target.value)} InputProps={{ style: { color: "#fff" } }} InputLabelProps={{ style: { color: "#fff" } }} />
        <TextField label="Password" type="password" variant="filled" fullWidth value={password} onChange={(e) => setPassword(e.target.value)} InputProps={{ style: { color: "#fff" } }} InputLabelProps={{ style: { color: "#fff" } }} />
        <Button type="submit" variant="contained" color="primary">Login</Button>
      </Box>

      <Typography sx={{ mt: 2, color: "#fff" }}>
        Don't have an account? <Link to="/signup" style={{ color: "skyblue" }}>Sign Up</Link>
      </Typography>
    </Box>
  );
};

export default Login;