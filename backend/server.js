import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "./models/User.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));


// Create Default User Once
app.get("/seed", async (req, res) => {
  try {
    const existing = await User.findOne({
      username: "admin"
    });

    if (existing) {
      return res.json({
        message: "User already exists"
      });
    }

    const hashedPassword = await bcrypt.hash(
      "admin123",
      10
    );

    await User.create({
      username: "admin",
      password: hashedPassword
    });

    res.json({
      message: "Admin Created"
    });
  } catch (err) {
    res.status(500).json(err);
  }
});


// Login
app.post("/login", async (req, res) => {
  try {
    const { username, password } = req.body;

    const user = await User.findOne({
      username
    });

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "User Not Found"
      });
    }

    const match = await bcrypt.compare(
      password,
      user.password
    );

    if (!match) {
      return res.status(401).json({
        success: false,
        message: "Invalid Password"
      });
    }

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.json({
      success: true,
      token
    });
  } catch (err) {
    res.status(500).json({
      message: err.message
    });
  }
});

app.listen(process.env.PORT, () =>
  console.log(
    `Server Running On ${process.env.PORT}`
  )
);