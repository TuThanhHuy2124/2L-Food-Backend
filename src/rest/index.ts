import { Router } from "express";
import menuRoutes from "./routes/menu";

const router = Router();

// Mount different REST routes
router.use("/menu", menuRoutes);
// router.use("/orders", orderRoutes);
// router.use("/customers", customerRoutes);

export default router;
