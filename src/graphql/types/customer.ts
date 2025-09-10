import { gql } from "apollo-server-express";

export const customerTypeDefs = gql`
    type Customer {
        id: ID!
        created_at: DateTime!
        first_name: String!
        last_name: String!
        country: String
        state: String!
        city: String!
        zipcode: String!
        address: String!
        phone_number: String!
        orders: [Order]!
    }

    extend type Query {
        customers: [Customer]
        customer(id: ID!): Customer
    }

    extend type Mutation {
        addCustomer(
            first_name: String!
            last_name: String!
            state: String!
            city: String!
            zipcode: String!
            address: String!
            phone_number: String!
        ): Customer

        modifyCustomer(
            id: ID!
            first_name: String
            last_name: String
            country: String
            state: String
            city: String
            zipcode: String
            address: String
            phone_number: String
        ): Customer
    }
`;
