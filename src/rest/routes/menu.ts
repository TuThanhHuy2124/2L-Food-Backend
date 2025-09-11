import { Router } from "express";
import { prisma } from "../../prisma";
import { menuResolvers } from "../../graphql/resolvers/menu";

const router = Router();

router.get("/", async (req, res) => {
    res.json("Test");
});

router.post("/", async (req, res) => {
    res.json("Test");
});

export default router;
