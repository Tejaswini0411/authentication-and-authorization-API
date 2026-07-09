const express = require("express");
const jwt = require("jsonwebtoken");

const app = express();
app.use(express.json());

const SECRET = "mysecretkey";

// Dummy Users
const users = [
  { id: 1, username: "admin", password: "123", role: "admin" },
  { id: 2, username: "user", password: "123", role: "user" }
];


// 🔐 LOGIN ROUTE
app.post("/login", (req, res) => {

  const { username, password } = req.body;

  const user = users.find(
    u => u.username === username && u.password === password
  );

  if (!user) {
    return res.status(401).json({ message: "Invalid credentials ❌" });
  }

  const token = jwt.sign(
    { id: user.id, role: user.role },
    SECRET,
    { expiresIn: "1h" }
  );

  res.json({
    message: "Login successful ✅",
    token
  });
});


// 🔐 JWT Middleware
function authenticateToken(req, res, next) {

  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) return res.status(401).json({ message: "Token required ❌" });

  jwt.verify(token, SECRET, (err, user) => {
    if (err) return res.status(403).json({ message: "Invalid token ❌" });

    req.user = user;
    next();
  });
}


// 📊 DASHBOARD ROUTE
app.get("/dashboard", authenticateToken, (req, res) => {

  res.json({
    message: "Dashboard opened successfully 🚀",
    user: req.user
  });

});


// 👑 ADMIN ROUTE
app.get("/admin", authenticateToken, (req, res) => {

  if (req.user.role === "admin") {
    return res.json({
      message: "Admin logged successfully ✅",
      user: req.user
    });
  }

  return res.status(403).json({
    message: "Only admin can access ❌"
  });

});


// 🚀 SERVER START
app.listen(5000, () => {
  console.log("Server running on port 3000");
});