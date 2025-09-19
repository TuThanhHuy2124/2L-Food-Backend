import { Router } from "express";
import uploadRoutes from "./routes/images";

const router = Router();

// Mount different REST routes
router.use("/images", uploadRoutes);
// router.use("/orders", orderRoutes);
// router.use("/customers", customerRoutes);

export default router;
