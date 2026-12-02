
import dotenv from "dotenv";
import pg from "pg";

dotenv.config();

const { Pool } = pg;

const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: {
        rejectUnauthorized: false
    }
});

async function testConnection() {
    try {
        const result = await pool.query("SELECT NOW() AS current_time");

        console.log("Neon DB Connected Successfully!");
        console.log("Database Time:", result.rows[0].current_time);

        const tables = await pool.query(`
            SELECT table_schema, table_name
            FROM information_schema.tables
            WHERE table_type = 'BASE TABLE'
            AND table_schema = 'public'
            ORDER BY table_name
        `);

        console.log("Available Database Tables:");
        console.table(tables.rows);

    } catch (error) {
        console.error("Database Connection Failed!");
        console.error(error.message);
    } finally {
        await pool.end();
    }
}

testConnection();
