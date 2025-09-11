import express from "express";
import cors from "cors";
import restRouter from "./rest";
import { createGraphQLServer } from "./graphql";

const app = express();
app.use(cors());
app.use(express.json());

// REST API
// app.use("/api", restRouter);

// GraphQL API
const startGraphQL = async () => {
  const server = createGraphQLServer();
  await server.start();
  server.applyMiddleware({ app, path: "/graphql" });
};

startGraphQL();

app.listen(4000, () => {
  console.log("Server running on http://localhost:4000");
  console.log("GraphQL at http://localhost:4000/graphql");
});
