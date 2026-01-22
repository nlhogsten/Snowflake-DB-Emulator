-- DDL for Presentation orders
CREATE TABLE IF NOT EXISTS orders (
    order_id VARCHAR(50) PRIMARY KEY,
    location_name VARCHAR(100),
    total_amount DECIMAL(10, 2),
    order_date DATE DEFAULT CURRENT_DATE,
    items JSONB
);

-- Seed Data
INSERT INTO orders (order_id, location_name, total_amount, items)
VALUES 
('ORD-001', 'Draper Store', 45.50, '{"burger": 2, "fries": 1}'),
('ORD-002', 'Kapahulu Store', 32.00, '{"bowl": 1, "drink": 1}'),
('ORD-003', 'Hilo Store', 12.75, '{"coffee": 1, "pastry": 1}');
