import { gql } from "apollo-server-express";

export const menuTypeDefs = gql`
    type MenuGroup {
        id: BigInt!
        name: String!
        menu_item: [MenuItem]!
    }

    type MenuItem {
        id: BigInt!
        name: String!
        image_src: String!
        price: Float!
        note: String
        menu_group_id: BigInt!
    }

    extend type Query {
        menu: [MenuGroup]!
        menuGroup(id: BigInt!): MenuGroup!
        menuItem(id: BigInt!): MenuItem!
    }

    extend type Mutation {
        addMenuGroup(
            name: String!
        ): MenuGroup

        modifyMenuGroup(
            id: BigInt!
            name: String!
        ): MenuGroup

        addMenuItem(
            name: String!
            image_src: String!
            price: Float!
            note: String!
            menu_group_id: BigInt!
        ): MenuItem

        modifyMenuItem(
            id: BigInt!
            name: String
            new_name: String
            image_src: String
            price: Float
            note: String
            menu_group_id: BigInt
        ): MenuItem

        deleteMenuItem(
            id: BigInt!
        ): MenuItem
    }
`;
