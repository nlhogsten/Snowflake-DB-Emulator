import express from 'express';
import { connector } from './connector';
import { externalService } from './services/MockExternalService';

const app = express();
const port = 3000;

app.use(express.json());

// Simple Request Logger Middleware
app.use((req, res, next) => {
    const timestamp = new Date().toISOString();
    console.log(`[${timestamp}] ${req.method} ${req.url}`);
    next();
});

// Presentation Endpoint: Fetch all orders
app.get('/orders', async (req, res) => {
    try {
        const result = await connector.executeQuery('SELECT * FROM orders');
        res.json(result);
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
});

// Presentation Endpoint: Demonstrate Snowflake Syntax Emulation
// e.g. POST { "sql": "SELECT * FROM orders WHERE location_name = ?", "binds": ["Draper Store"] }
app.post('/query', async (req, res) => {
    const { sql, binds } = req.body;

    if (!sql) {
        return res.status(400).json({ error: 'SQL query is required' });
    }

    try {
        const result = await connector.executeQuery(sql, binds || []);
        res.json({
            message: "Snowflake syntax emulated successfully!",
            originalSql: sql,
            emulatedSql: result.emulatedSql,
            data: result.rows
        });
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
});

/**
 * Presentation Endpoint: Simulate External Data Ingestion
 * Fetches data from a mock external service and "syncs" it into the local emulator.
 */
app.post('/sync', async (req, res) => {
    try {
        console.log('🔄 Initiating external data sync...');
        const externalData = await externalService.fetchData();

        const results = [];
        for (const item of externalData) {
            // Demonstrate using Snowflake-style '?' placeholders for ingestion
            const sql = 'INSERT INTO orders (order_id, location_name, total_amount, items) VALUES (?, ?, ?, ?) ON CONFLICT DO NOTHING';
            const binds = [item.id, item.location, item.amount, JSON.stringify(item.details)];

            const result = await connector.executeQuery(sql, binds);
            results.push({ id: item.id, status: 'synced' });
        }

        res.json({
            message: 'External data synced to Snowflake Emulator',
            processedCount: results.length,
            records: results
        });
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
});

app.listen(port, () => {
    console.log('--------------------------------------------------');
    console.log(`❄️  Snowflake Emulator Server running at http://localhost:${port}`);
    console.log(`📦 Database Adminer available at http://localhost:8085`);
    console.log('--------------------------------------------------');
});
