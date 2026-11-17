import express from "express";
import cors from "cors";
import usersRouter from "./routes/users.js";

const app = express();
const PORT = process.env.PORT || 5000;

// Allow the React app (Vite dev server) to call this API from the browser.
app.use(cors({ origin: "http://localhost:5173" }));

// Parse JSON request bodies (needed for POST/PUT APIs later).
app.use(express.json());

// Health check: confirms the server is up.
app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.use("/api/users", usersRouter);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
