import { prisma } from "../../prisma";
import { OrderInput } from "../types/order";
import { scalarResolvers } from "../types/scalars";

export const orderResolvers = {
    BigInt: scalarResolvers.BigInt,

    Query: {
        orders: async () => {
            return prisma.order.findMany({ include: { customer: true } });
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
                order_items,
            }: OrderInput
        ) => {
            return prisma.order.create({
                data: {
                    customer_id,
                    status,
                    order_total,
                    order_note,
                    order_items: {
                        create: order_items.map((item) => ({ ...item })),
                    },
                },
                include: {
                    order_items: true,
                },
            });
        },

        modifyOrder: async (
            _: any,
            {
                id,
                customer_id,
                status,
                order_total,
                order_note,
            }: {
                id: number;
                customer_id: number;
                status: string;
                order_total: number;
                order_note: string;
            }
        ) => {
            return prisma.order.update({
                where: { id },
                data: {
                    customer_id,
                    status,
                    order_total,
                    order_note,
                },
            });
        },
    },
};
