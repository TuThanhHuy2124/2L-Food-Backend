// src/resolvers.ts
import { prisma } from "../../prisma";
import { CustomerInput } from "../types/customer";
import { OrderItemInput } from "../types/order";
import { scalarResolvers } from "../types/scalars";

export const customerResolvers = {
    DateTime: scalarResolvers.DateTime,
    BigInt: scalarResolvers.BigInt,

    Query: {
        customers: async () => {
            return prisma.customer.findMany({ include: { orders: true } });
        },

        customer: async (_: any, { id }: { id: number }) => {
            return prisma.customer.findUnique({
                where: { id },
                include: { orders: true },
            });
        },
    },

    Mutation: {
        addCustomerAndOrder: async (
            _: any,
            {
                first_name,
                last_name,
                state,
                city,
                zipcode,
                address,
                phone_number,
                contact_method,
                newsletter_subscription,
                order,
            }: CustomerInput
        ) => {
            return prisma.customer.upsert({
                where: { address, phone_number },
                update: {
                    orders: {
                        create: {
                            status: order.status,
                            order_total: order.order_total,
                            order_note: order.order_note,
                            order_items: {
                                create: order.order_items.map((item) => ({
                                    ...item,
                                })),
                            },
                        },
                    },
                },
                create: {
                    first_name,
                    last_name,
                    state,
                    city,
                    zipcode,
                    address,
                    phone_number,
                    contact_method,
                    newsletter_subscription,
                    orders: {
                        create: {
                            status: order.status,
                            order_total: order.order_total,
                            order_note: order.order_note,
                            order_items: {
                                create: order.order_items.map((item) => ({
                                    ...item,
                                })),
                            },
                        },
                    },
                },
                include: { orders: { include: { order_items: true } } },
            });
        },

        modifyCustomer: async (
            _: any,
            {
                id,
                first_name,
                last_name,
                state,
                city,
                zipcode,
                address,
                phone_number,
                contact_method,
                newsletter_subscription,
            }: {
                id: number;
                first_name: string;
                last_name: string;
                state: string;
                city: string;
                zipcode: string;
                address: string;
                phone_number: string;
                contact_method: string;
                newsletter_subscription: boolean;
            }
        ) => {
            return prisma.customer.update({
                where: { id },
                data: {
                    first_name,
                    last_name,
                    state,
                    city,
                    zipcode,
                    address,
                    phone_number,
                    contact_method,
                    newsletter_subscription,
                },
            });
        },
    },
};
