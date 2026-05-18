import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import type { Request, Response } from "express";

dotenv.config();

const app = express();
const port = Number(process.env.PORT || 4000);

app.use(cors());
app.use(express.json());

app.get("/health", (_req: Request, res: Response) => {
  res.json({ status: "ok", service: "backend" });
});

app.listen(port, () => {
  console.log(`Backend running on http://localhost:${port}`);
});
