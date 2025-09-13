import { gql } from "apollo-server-express";

export const menuTypeDefs = gql`
    type MenuGroup {
        id: BigInt!
        name: String!
        menu_items: [MenuItem]!
    }

    type MenuItem {
        id: BigInt!
        name: String!
        image_src: String!
        price: Float!
        note: String
        menu_group_id: BigInt!
        quantity: Int!
    }

    type FreeMenuItem {
        id: BigInt!
        quantity: Int!
        menu_item: MenuItem
    }

    extend type Query {
        menu: [MenuGroup]
        menuGroup(id: BigInt!): MenuGroup
        menuItem(id: BigInt!): MenuItem
        freeMenuItems: [FreeMenuItem]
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
            quantity: Int!
        ): MenuItem

        modifyMenuItem(
            id: BigInt!
            name: String
            image_src: String
            price: Float
            note: String
            menu_group_id: BigInt
            quantity: Int!
        ): MenuItem

        deleteMenuItem(
            id: BigInt!
        ): MenuItem

        addFreeMenuItem(
            id: BigInt!
            quantity: Int!
        ): FreeMenuItem

        deleteFreeMenuItem(
            id: BigInt!
        ): FreeMenuItem
    }
`;
