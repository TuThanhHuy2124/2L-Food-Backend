import { gql } from "apollo-server-express";

export const orderTypeDefs = gql`
    type Order {
        id: ID!    
        created_at: DateTime!  
        customer_id: ID!
        status: String!
        order_total: Float!      
        order_note: String!    
        contact_method: String!
        newsletter_subscription: Boolean!
        order_items: [OrderItem]!
    }

    type OrderItem {
        id: ID!
        order_id: ID!
        menu_item_id: ID!
        name: String!   
        price: Float!    
        quantity: Int!
    }

    input OrderItemInput {
        menu_item_id: ID!
        name: String!   
        price: Float!    
        quantity: Int!
    }

    extend type Query {
        orders: [Order]
        order(id: ID!): Order
    }

    extend type Mutation {
        addOrder( 
            customer_id: ID!
            status: String!
            order_total: Float!      
            order_note: String!    
            contact_method: String!
            newsletter_subscription: Boolean!
            order_items: [OrderItemInput]!
        ): Order

        modifyOrder(
            id: ID!
            customer_id: ID
            status: String
            order_total: Float   
            order_note: String  
            contact_method: String
            newsletter_subscription: Boolean
        ): Order
    }
`;
