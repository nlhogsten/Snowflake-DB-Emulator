import express from 'express';
import { connector } from './connector';

const app = express();
const port = 3000;

app.use(express.json());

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

app.listen(port, () => {
    console.log('--------------------------------------------------');
    console.log(`❄️  Snowflake Emulator Server running at http://localhost:${port}`);
    console.log(`📦 Database Adminer available at http://localhost:8085`);
    console.log('--------------------------------------------------');
});
