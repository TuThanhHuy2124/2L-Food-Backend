import { MenuGroup, MenuItem, Prisma, PrismaClient } from "@prisma/client";
import { createClient } from "@supabase/supabase-js";
import fs from "fs";

const client = new PrismaClient();
const supabase = createClient(
    process.env.SUPABASE_URL ?? "",
    process.env.SUPABASE_SERVICE_ROLE_KEY ?? ""
);

export async function uploadImage(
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

const getMenuGroup = (): Prisma.MenuGroupCreateInput[] => [
    { name: "Chả & Nem" },
    { name: "Thịt" },
];

const getMenuItem = (
    menu_groups: MenuGroup[]
): Prisma.MenuItemCreateInput[] => [
    {
        menu_group: { connect: { id: menu_groups[0].id } },
        name: "Chả Bò",
        image_src: "",
        price: 18,
        note: "Price per lbs",
        quantity: 100,
    },
    {
        menu_group: { connect: { id: menu_groups[0].id } },
        name: "Chả Cá Măng (Sống)",
        image_src: "",
        price: 15,
        note: "Price per lbs",
        quantity: 150,
    },
    {
        menu_group: { connect: { id: menu_groups[0].id } },
        name: "Chả Cá Măng (Chiên Sẵn)",
        image_src: "",
        price: 12,
        note: "Price per 0.5 lbs",
        quantity: 120,
    },
    {
        menu_group: { connect: { id: menu_groups[0].id } },
        name: "Chả Huế (Nhỏ)",
        image_src: "",
        price: 3,
        note: "Price per 2 counts",
        quantity: 200,
    },
    {
        menu_group: { connect: { id: menu_groups[0].id } },
        name: "Chả Huế (Lớn)",
        image_src: "",
        price: 14,
        note: "Price per lbs",
        quantity: 325,
    },
    {
        menu_group: { connect: { id: menu_groups[0].id } },
        name: "Chả Ốc",
        image_src: "",
        price: 3.5,
        note: "Price per count",
        quantity: 125,
    },
    {
        menu_group: { connect: { id: menu_groups[1].id } },
        name: "Bò Ướp Sa Tế",
        image_src: "",
        price: 36,
        note: "Price per 2 lbs",
        quantity: 75,
    },
    {
        menu_group: { connect: { id: menu_groups[1].id } },
        name: "Heo Rừng Xào Lăn",
        image_src: "",
        price: 38,
        note: "Price per 2 lbs",
        quantity: 90,
    },
    {
        menu_group: { connect: { id: menu_groups[1].id } },
        name: "Heo Rừng Ướp Nướng",
        image_src: "",
        price: 38,
        note: "Price per 2 lbs",
        quantity: 135,
    },
    {
        menu_group: { connect: { id: menu_groups[1].id } },
        name: "Dê Ướp Nướng",
        image_src: "",
        price: 38,
        note: "Price per 2 lbs",
        quantity: 180,
    },
];

const getFreeMenuItem = (
    menu_items: MenuItem[]
): Prisma.FreeMenuItemCreateInput[] => [
    { menu_item: { connect: { id: menu_items[3].id } }, quantity: 2 },
    { menu_item: { connect: { id: menu_items[5].id } }, quantity: 1 },
];

const main = async () => {
    await client.menuItem.deleteMany();
    await client.menuGroup.deleteMany();
    await supabase.storage.emptyBucket("images");

    const menu_groups = await Promise.all(
        getMenuGroup().map((menu_group) =>
            client.menuGroup.create({ data: menu_group })
        )
    );
    const menu_items = await Promise.all(
        getMenuItem(menu_groups).map((menu_item) =>
            client.menuItem.create({ data: menu_item })
        )
    );
    const free_menu_items = await Promise.all(
        getFreeMenuItem(menu_items).map((free_menu_item) =>
            client.freeMenuItem.create({ data: free_menu_item })
        )
    );

    
    await supabase.storage.createBucket("images", {
        public: true,
    });
    
    const result = await Promise.all(menu_items.map((menu_item) =>
        client.menuItem.update({
            where: { id: menu_item.id },
            data: { image_src: `${menu_item.id}.png` },
        })
    ));

    result.map((menu_item) =>
        uploadImage(
            "menu_item",
            "./prisma/seed/default.png",
            `${menu_item.id}.png`
        )
    );
};

main();
