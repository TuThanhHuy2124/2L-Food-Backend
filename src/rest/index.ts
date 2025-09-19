import { Router } from "express";
import uploadRoutes from "./routes/upload";

const router = Router();

// Mount different REST routes
router.use("/upload", uploadRoutes);
// router.use("/orders", orderRoutes);
// router.use("/customers", customerRoutes);

export default router;
