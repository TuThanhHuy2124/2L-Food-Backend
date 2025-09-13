// src/resolvers.ts
import { prisma } from "../../prisma";
import { scalarResolvers } from "../types/scalars";

export const menuResolvers = {
    BigInt: scalarResolvers.BigInt,

    Query: {
        menu: async () => {
            return prisma.menuGroup.findMany({
                include: { menu_items: true },
            });
        },

        menuGroup: async (_: any, { id }: { id: number }) => {
            return prisma.menuGroup.findUnique({
                where: { id },
                include: { menu_items: true },
            });
        },

        menuItem: async (_: any, { id }: { id: number }) => {
            return prisma.menuItem.findUnique({
                where: { id },
            });
        },

        freeMenuItems: async () => {
            const test = prisma.freeMenuItem.findMany({
                include: { menu_item: true },
            });

            return test;
        },
    },

    Mutation: {
        addMenuGroup: async (_: any, { name }: { name: string }) => {
            return prisma.menuGroup.create({
                data: { name },
            });
        },

        modifyMenuGroup: async (
            _: any,
            { id, name }: { id: number; name: string }
        ) => {
            return prisma.menuGroup.update({
                data: { name },
                where: { id },
            });
        },

        addMenuItem: async (
            _: any,
            {
                name,
                image_src,
                price,
                note,
                menu_group_id,
                quantity,
            }: {
                name: string;
                image_src: string;
                price: number;
                note: string;
                menu_group_id: number;
                quantity: number;
            }
        ) => {
            return prisma.menuItem.create({
                data: {
                    name,
                    image_src,
                    price,
                    note,
                    menu_group_id,
                    quantity,
                },
            });
        },

        modifyMenuItem: async (
            _: any,
            {
                id,
                name,
                image_src,
                price,
                note,
                menu_group_id,
                quantity,
            }: {
                id: number;
                name?: string;
                image_src?: string;
                price?: number;
                note?: string;
                menu_group_id?: number;
                quantity?: number;
            }
        ) => {
            return prisma.menuItem.update({
                where: { id },
                data: {
                    name,
                    image_src,
                    price,
                    note,
                    menu_group_id,
                    quantity,
                },
            });
        },

        deleteMenuItem: async (_: any, { id }: { id: number }) => {
            return prisma.menuItem.delete({
                where: { id },
            });
        },

        addFreeMenuItem: async (
            _: any,
            { id, quantity }: { id: number; quantity: number }
        ) => {
            return prisma.freeMenuItem.create({
                data: {
                    id,
                    quantity,
                },
            });
        },

        deleteFreeMenuItem: async (_: any, { id }: { id: number }) => {
            return prisma.freeMenuItem.delete({
                where: { id },
            });
        },
    },
};
