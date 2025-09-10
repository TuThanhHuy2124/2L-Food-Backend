import { mergeResolvers } from "@graphql-tools/merge";
import { menuResolvers } from "./resolvers/menu";

export const resolvers = mergeResolvers([menuResolvers]);