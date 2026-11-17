import { Router } from "express";
import { users } from "../data/users.js";

const router = Router();

// GET /api/users -> list of all users
router.get("/", (req, res) => {
  res.json(users);
});

export default router;
