import { Pool } from 'pg';

/**
 * SnowflakeConnector (Emulator)
 * Simple class to handle Postgres connection and SQL transformation
 */
export class SnowflakeConnector {
    private pool: Pool;

    constructor() {
        this.pool = new Pool({
            user: 'snowflake_user',
            host: 'localhost',
            database: 'snowflake_db',
            password: 'snowflake_password',
            port: 5439,
        });
    }

    /**
     * Executes a query after transforming Snowflake '?' to Postgres '$n'
     */
    public async executeQuery(sql: string, binds: any[] = []) {
        try {
            // Show the transformation logic in the presentation!
            let paramIndex = 1;
            const convertedSql = sql.replace(/\?/g, () => `$${paramIndex++}`);

            const result = await this.pool.query(convertedSql, binds);

            return {
                rows: result.rows,
                rowCount: result.rowCount,
                emulatedSql: convertedSql
            };
        } catch (error: any) {
            console.error('Emulator Query Error:', error.message);
            throw error;
        }
    }

    public async disconnect() {
        await this.pool.end();
    }
}

// Singleton for easy access
export const connector = new SnowflakeConnector();
