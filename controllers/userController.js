const user = require("../models/User");
const users = require("../models/User");

//for sign up
exports.signup = (req, res) => {
  const { username, password } = req.body;
  if (user.find((user) => user.username === username)) {
    return res.status(400).json({ message: "Username already exist" });
  }
  user.push({ username, password });
  res.status(201).json({ message: "User registered successfully" });
};

//for sign in
exports.signin = (req, res) => {
  const { username, password } = req.body;
  const user = users.find(
    (user) => user.username === username && user.password === password,
  );
  if (!user) {
    return res.status(401).json({ message: "Invalid Credentials" });
  }
  res.status(200).json({ message: "Login successfully", username });
};
