import { Pool } from "pg";
import { env } from "../env";
import { drizzle } from "drizzle-orm/node-postgres";
import { relations } from "./relations";

const createPool = () => {
  return new Pool({
    connectionString: env.DATABASE_URL,
    min: env.DATABASE_POOL_MIN,
    max: env.DATABASE_POOL_MAX,
  });
};

const client = createPool();

export const db = drizzle({ client, relations });
