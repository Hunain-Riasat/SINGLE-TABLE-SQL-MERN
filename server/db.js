const sql = require("mssql");
require("dotenv").config();

const DB   = process.env.DB_NAME     || "hunaindb";
const USER = process.env.DB_USER     || "studentdb_user";
const PASS = process.env.DB_PASSWORD || "StudentDB@2024!";

// SQL Server Authentication (username + password).
// Works reliably with mssql + msnodesqlv8 on any Windows setup.
const config = {
  server:   "localhost",
  database: DB,
  driver:   "msnodesqlv8",
  user:     USER,
  password: PASS,
  options: {
    instanceName:           "SQLEXPRESS",
    trustServerCertificate: true,
    encrypt:                false,
    enableArithAbort:       true,
  },
};

let pool = null;

async function getPool() {
  if (pool) return pool;
  console.log(`   Connecting to localhost\\SQLEXPRESS / ${DB} as [${USER}] …`);
  pool = await new sql.ConnectionPool(config).connect();
  console.log(`✅  Connected to SQL Server — ${DB}`);
  return pool;
}

module.exports = { getPool, sql };
