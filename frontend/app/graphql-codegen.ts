import type { CodegenConfig } from "@graphql-codegen/cli";
import { loadEnvConfig } from "@next/env";

const projectDir = process.cwd();
loadEnvConfig(projectDir);

const subgraphUrl = process.env.NEXT_PUBLIC_SUBGRAPH_URL;
const subgraphOrigin = process.env.NEXT_PUBLIC_SUBGRAPH_ORIGIN;
const apiKey = process.env.THEGRAPH_API_KEY;

if (!subgraphUrl) {
  throw new Error("Missing NEXT_PUBLIC_SUBGRAPH_URL in env.");
}
if (!apiKey) {
  throw new Error("Missing THEGRAPH_API_KEY in env.");
}

const config: CodegenConfig = {
  schema: {
    [subgraphUrl]: {
      headers: {
        Authorization: `Bearer ${apiKey}`,
        ...(subgraphOrigin ? { Origin: subgraphOrigin } : {}),
      },
    },
  },

  documents: "src/**/*.{ts,tsx}",
  ignoreNoDocuments: true,
  generates: {
    "./src/graphql/": {
      preset: "client",
      config: {
        dedupeFragments: true,
        documentMode: "string",
        strictScalars: true,
        scalars: {
          BigDecimal: "string",
          BigInt: "string",
          Bytes: "string",
          Int8: "number",
          Timestamp: "string",
        },
      },
    },
  },
};

export default config;