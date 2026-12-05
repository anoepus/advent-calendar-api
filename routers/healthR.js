import { Router } from "express";
const router = Router();

//health check
router.get("/health", (req, res) => {
    res.send({ status: "ok", uptime: process.uptime() });
});

export default router;