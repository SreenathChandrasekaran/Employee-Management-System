import express from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import db from "../config/db.js";

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: HR
 *   description: HR authentication & management
 */

/**
 * @swagger
 * /api/hr/login:
 *   post:
 *     summary: HR login
 *     tags: [HR]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *                 example: hr@gmail.com
 *               password:
 *                 type: string
 *                 example: 123456
 *     responses:
 *       200:
 *         description: Login successful
 *       401:
 *         description: Invalid credentials
 */






router.post("/register", async (req, res) => {
  const { name, email, password } = req.body;

  const hashedPassword = await bcrypt.hash(password, 10);

  await db.query(
    "INSERT INTO hrs (name, email, password) VALUES (?,?,?)",
    [name, email, hashedPassword]
  );

  res.json({ message: "HR registered successfully" });
});


router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const [rows] = await db.query(
    "SELECT * FROM hrs WHERE email=?",
    [email]
  );

  if (!rows.length)
    return res.status(401).json({ message: "Invalid credentials" });

  const hr = rows[0];
  const isMatch = await bcrypt.compare(password, hr.password);

  if (!isMatch)
    return res.status(401).json({ message: "Invalid credentials" });

  const token = jwt.sign({ id: hr.id }, process.env.JWT_SECRET, {
    expiresIn: "1d"
  });

  res.json({ token });
});

export default router;
