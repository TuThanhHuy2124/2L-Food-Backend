import { gql } from "apollo-server-express";

export const orderTypeDefs = gql`
    type Order {
        id: BigInt!
        created_at: DateTime!
        customer_id: BigInt!
        status: String!
        order_total: Float!
        order_note: String!
        order_items: [OrderItem]!
        customer: Customer!
    }

    type OrderItem {
        id: BigInt!
        order_id: BigInt!
        menu_item_id: BigInt!
        name: String!
        price: Float!
        quantity: Int!
    }

    input OrderInput {
        status: String!
        order_total: Float!
        order_note: String!
        order_items: [OrderItemInput]!
    }

    input OrderItemInput {
        menu_item_id: BigInt!
        name: String!
        price: Float!
        quantity: Int!
    }

    extend type Query {
        orders: [Order]
        order(id: BigInt!): Order
    }

    extend type Mutation {
        addOrder(
            customer_id: BigInt!
            status: String!
            order_total: Float!
            order_note: String!
            order_items: [OrderItemInput]!
        ): Order

        modifyOrder(
            id: BigInt!
            customer_id: BigInt
            status: String
            order_total: Float
            order_note: String
        ): Order
    }
`;

export type OrderItemInput = {
    menu_item_id: number;
    name: string;
    price: number;
    quantity: number;
};

export type OrderInput = {
    customer_id: number;
    status: string;
    order_total: number;
    order_note: string;
    order_items: OrderItemInput[];
};
