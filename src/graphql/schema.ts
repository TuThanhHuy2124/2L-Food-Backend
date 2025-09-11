import { gql } from "apollo-server-express";
import { customerTypeDefs } from "./types/customer";
import { menuTypeDefs } from "./types/menu";
import { orderTypeDefs } from "./types/order";
import { scalarTypeDefs } from "./types/scalars";

export const typeDefs = gql`
    ${scalarTypeDefs}

    type Query {
        _empty: String
    }

    type Mutation {
        _empty: String
    }

    ${customerTypeDefs}
    ${menuTypeDefs}
    ${orderTypeDefs}
`;
