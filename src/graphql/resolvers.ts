import { mergeResolvers } from "@graphql-tools/merge";
import { menuResolvers } from "./resolvers/menu";
import { orderResolvers } from "./resolvers/order";
import { customerResolvers } from "./resolvers/customer";

export const resolvers = mergeResolvers([
    menuResolvers,
    orderResolvers,
    customerResolvers,
]);
