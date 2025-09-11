// src/resolvers.ts
import { prisma } from "../../prisma";
import { scalarResolvers } from "../types/scalars";

export const customerResolvers = {
    DateTime: scalarResolvers.DateTime,
    BigInt: scalarResolvers.BigInt,

    Query: {
        customers: async () => {
            return prisma.customer.findMany();
        },

        customer: async (_: any, { id }: { id: number }) => {
            return prisma.customer.findUnique({
                where: { id },
                include: { orders: true },
            });
        },
    },

    Mutation: {
        addCustomer: async (
            _: any,
            {
                first_name,
                last_name,
                state,
                city,
                zipcode,
                address,
                phone_number,
            }: {
                first_name: string;
                last_name: string;
                state: string;
                city: string;
                zipcode: string;
                address: string;
                phone_number: string;
            }
        ) => {
            return prisma.customer.create({
                data: {
                    first_name,
                    last_name,
                    state,
                    city,
                    zipcode,
                    address,
                    phone_number,
                },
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
            }: {
                id: number;
                first_name: string;
                last_name: string;
                state: string;
                city: string;
                zipcode: string;
                address: string;
                phone_number: string;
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
                },
            });
        },
    },
};
