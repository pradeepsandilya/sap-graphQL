import { ApolloServer } from "apollo-server";
import { readFileSync } from "fs";
import { resolvers } from "./resolvers.js";
import path from "path";
import url from "url";

const __dirname = path.dirname(url.fileURLToPath(import.meta.url));
const typeDefs = readFileSync(path.join(__dirname, "schema.graphql"), "utf8");

const server = new ApolloServer({ typeDefs, resolvers });
server.listen({ port: 4001 }).then(({ url }) => {
  console.log(`🚀 sap-graph-api ready at ${url}`);
});
