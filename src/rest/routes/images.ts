import multer from "multer";
import { Router } from "express";
import { prisma } from "../../prisma";
import { menuResolvers } from "../../graphql/resolvers/menu";
import { supabase } from "../../supabase";

const router = Router();
const upload = multer({ storage: multer.memoryStorage() });

const renameFile = (id: number, mimetype: string) => {
    const typePath = mimetype.split("/");
    const type = typePath[typePath.length - 1];
    return `${id}_${new Date().getTime()}.${type}`;
};

router.get("/carousel", async (req, res) => {
    try {
        const images = (await supabase.storage.from("images").list("carousel"))
            .data;

        return res
            .status(200)
            .json({ image_srcs: images?.map((image) => image.name) });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Download failed" });
    }
});

router.post("/carousel", upload.single("image"), async (req, res) => {
    try {
        const file = req.file as Express.Multer.File | undefined;
        console.log(file);

        if (!file) return res.status(400).json({ error: "No file uploaded" });

        const fileName = renameFile(new Date().getTime(), file.mimetype);
        const filePath = `carousel/${fileName}`;

        const { error } = await supabase.storage
            .from("images")
            .upload(filePath, file.buffer, {
                upsert: true,
                contentType: file.mimetype,
            });

        if (error) {
            console.log(error);
            return res.status(500).json({ error: error.message });
        }

        return res.status(200).json({ image_src: fileName });
    } catch (err: any) {
        console.error(err);
        res.status(500).json({ error: "Upload failed" });
    }
});

router.delete("/carousel", async (req, res) => {
    try {
        const name = req.body.name as string;

        const { error } = await supabase.storage
            .from("images")
            .remove(["carousel/" + name]);
        
        if (error) {
            console.log(error);
            return res.status(500).json({ error: error.message });
        }

        return res.status(200).json({ image_src: name });
    } catch (err: any) {
        console.error(err);
        res.status(500).json({ error: "Upload failed" });
    }
});

router.post("/menu_item", upload.single("image"), async (req, res) => {
    try {
        const file = req.file as Express.Multer.File | undefined;
        const id = Number(req.body.id);
        console.log(file, id);

        if (!file) return res.status(400).json({ error: "No file uploaded" });

        const fileName = renameFile(id, file.mimetype);
        const filePath = `menu_item/${fileName}`;

        const { error } = await supabase.storage
            .from("images")
            .upload(filePath, file.buffer, {
                upsert: true,
                contentType: file.mimetype,
            });

        menuResolvers.Mutation.modifyMenuItem(undefined, {
            id: id,
            image_src: fileName,
        });

        if (error) {
            console.log(error);
            return res.status(500).json({ error: error.message });
        }

        return res.status(200).json({ image_src: fileName });
    } catch (err: any) {
        console.error(err);
        res.status(500).json({ error: "Upload failed" });
    }
});

export default router;
