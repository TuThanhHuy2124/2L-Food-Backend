import { gql } from "apollo-server-express";
import { OrderInput } from "./order";

export const customerTypeDefs = gql`
    type Customer {
        id: BigInt!
        created_at: DateTime!
        first_name: String!
        last_name: String!
        country: String
        state: String!
        city: String!
        zipcode: String!
        apt_number: String!
        address: String!
        phone_number: String!
        contact_method: String!
        newsletter_subscription: Boolean!
        orders: [Order]!
    }

    extend type Query {
        customers: [Customer]
        customer(id: BigInt!): Customer
    }

    extend type Mutation {
        addCustomerAndOrder(
            first_name: String!
            last_name: String!
            state: String!
            city: String!
            zipcode: String!
            apt_number: String!
            address: String!
            phone_number: String!
            contact_method: String!
            newsletter_subscription: Boolean!
            orders: [OrderInput]!
        ): Customer

        addCustomer(
            first_name: String!
            last_name: String!
            state: String!
            city: String!
            zipcode: String!
            apt_number: String!
            address: String!
            phone_number: String!
            contact_method: String!
            newsletter_subscription: Boolean!
        ): Customer

        modifyCustomer(
            id: BigInt!
            first_name: String
            last_name: String
            country: String
            state: String
            city: String
            zipcode: String
            apt_number: String
            address: String
            phone_number: String
            contact_method: String
            newsletter_subscription: Boolean
        ): Customer
    }
`;

export type CustomerInput = {
    first_name: string;
    last_name: string;
    state: string;
    city: string;
    zipcode: string;
    address: string;
    phone_number: string;
    contact_method: string;
    newsletter_subscription: boolean;
    orders: Omit<OrderInput, 'customer_id'>[];
};
