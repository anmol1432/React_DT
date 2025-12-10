import { Connection, ConnectionOptions, createConnection } from 'typeorm';

import ActiveSession from '../models/activeSession';
import User from '../models/user';
import Role from '../models/role';

if (!process.env.SQLITE_PATH) {
  throw new Error('Database connection string (SQLITE_PATH) environment variable is not set.');
}

const options: ConnectionOptions = {
  type: 'postgres',
  url: process.env.SQLITE_PATH,
  entities: [User, ActiveSession, Role],
  logging: process.env.NODE_ENV === 'development',
  synchronize: true,
  migrations: ["src/migrations/*.ts"],
  ssl: {
    rejectUnauthorized: false,
  },
  database: 'MYDB_DT',
};

export let connection : Connection | undefined;

export const connect = async (): Promise<Connection | undefined> => {
  try {
    const conn = await createConnection(options);
    connection = conn;
    console.log(`Database connection success. Connection name: '${conn.name}' Database: '${conn.options.database}'`);
  } catch (err) {
    console.log(err);
  }
  return undefined;
};

export const PrepareDB = () => {
  // For testing purposes - returns a pool instance
  const { Pool } = require('pg');
  return new Pool({ connectionString: process.env.SQLITE_PATH });
};
