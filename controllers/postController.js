const posts = require("../models/Post");

exports.createPost = (req, res) => {
  const { username, content } = req.body;
  if (!username || !content) {
    return res.status(400).json({ message: "usernamme and content required" });
  }
  const post = { username, content, createdAt: new Date() };
  posts.push(post);
  res.status(201).json({ message: "post created" });
};

exports.getPosts = (req, res) => {
  res.json(posts);
};
