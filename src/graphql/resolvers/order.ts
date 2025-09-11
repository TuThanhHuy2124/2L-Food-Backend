// src/resolvers.ts
import { prisma } from "../../prisma";
import { scalarResolvers } from "../types/scalars";

export const orderResolvers = {
    BigInt: scalarResolvers.BigInt,

    Query: {
        orders: async () => {
            return prisma.order.findMany();
        },

        order: async (_: any, { id }: { id: number }) => {
            return prisma.order.findUnique({
                where: { id },
                include: { order_items: true },
            });
        },
    },

    Mutation: {
        addOrder: async (
            _: any,
            {
                customer_id,
                status,
                order_total,
                order_note,
                contact_method,
                newsletter_subscription,
                order_items,
            }: {
                customer_id: number;
                status: string;
                order_total: number;
                order_note: string;
                contact_method: string;
                newsletter_subscription: boolean;
                order_items: {
                    menu_item_id: number;
                    name: string;
                    price: number;
                    quantity: number;
                }[];
            }
        ) => {
            const order = await prisma.order.create({
                data: {
                    customer_id,
                    status,
                    order_total,
                    order_note,
                    contact_method,
                    newsletter_subscription,
                },
            });

            order_items.forEach((order_item) => {
                prisma.orderItem.create({
                    data: { ...order_item, order_id: order.id },
                });
            });

            return order;
        },

        modifyOrder: async (
            _: any,
            {
                id,
                customer_id,
                status,
                order_total,
                order_note,
                contact_method,
                newsletter_subscription,
            }: {
                id: number;
                customer_id: number;
                status: string;
                order_total: number;
                order_note: string;
                contact_method: string;
                newsletter_subscription: boolean;
            }
        ) => {
            return prisma.order.update({
                where: { id },
                data: {
                    customer_id,
                    status,
                    order_total,
                    order_note,
                    contact_method,
                    newsletter_subscription,
                },
            });
        },
    },
};
