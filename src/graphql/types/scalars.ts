import { gql } from "apollo-server-express";
import { GraphQLScalarType, Kind } from "graphql";

export const scalarTypeDefs = gql`
    scalar DateTime
    scalar BigInt
`;

export const scalarResolvers = {
    DateTime: new GraphQLScalarType({
        name: "DateTime",
        description: "ISO-8601 DateTime scalar type",
        serialize(value: unknown) {
            return new Date(value as string).toISOString();
        },
        parseValue(value: unknown) {
            return new Date(value as string);
        },
        parseLiteral(ast) {
            return ast.kind === Kind.STRING ? new Date(ast.value) : null;
        },
    }),

    BigInt: {
        name: "BigInt",
        description: "Custom scalar for BigInt values",
        serialize(value: bigint | number | string) {
            // convert BigInt to string for JSON
            return value.toString();
        },
        parseValue(value: string | number) {
            return BigInt(value);
        },
        parseLiteral(ast: any) {
            if (ast.kind === Kind.INT || ast.kind === Kind.STRING) {
                return BigInt(ast.value);
            }
            return null;
        },
    },
};
