import { createClient } from "@supabase/supabase-js";
import dotenv from "dotenv";
import fs from "fs";
dotenv.config();

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseKey) {
    throw new Error(
        "Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in environment"
    );
}

export const supabase = createClient(supabaseUrl, supabaseKey);

export async function uploadExistingImage(
    location: "menu_item" | "carousel",
    local: string,
    name: string
) {
    const fsFile = fs.readFileSync(local);
    const blob = new Blob([fsFile]);
    const file = new File([blob], name);

    const { data, error } = await supabase.storage
        .from("images")
        .upload(`${location}/${file.name}`, file, {
            cacheControl: "3600",
            upsert: false,
        });

    if (error) {
        console.error(error);
        return null;
    }

    console.log("Uploaded:", data);
    return data;
}
