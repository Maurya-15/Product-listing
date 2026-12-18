-- Runs once, when the database has no products table yet (see lib/db.js).

CREATE TABLE products (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name VARCHAR(100) NOT NULL,
  category VARCHAR(50) NOT NULL,
  price DECIMAL(10,2) NOT NULL CHECK (price >= 0),
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO products (name, category, price) VALUES
('Wireless Mouse', 'Accessories', 799.00),
('Mechanical Keyboard', 'Accessories', 3499.00),
('27 inch Monitor', 'Displays', 15999.00),
('USB-C Hub', 'Accessories', 1899.00),
('24 inch Full HD Monitor', 'Displays', 9499.00),
('Portable 15 inch Display', 'Displays', 12499.00),
('Noise Cancelling Headphones', 'Audio', 7999.00),
('Bluetooth Speaker', 'Audio', 2499.00),
('USB Microphone', 'Audio', 4299.00),
('1TB NVMe SSD', 'Storage', 6499.00),
('2TB External Hard Drive', 'Storage', 5799.00),
('128GB USB Flash Drive', 'Storage', 899.50),
('Wi-Fi 6 Router', 'Networking', 4999.00),
('8 Port Gigabit Switch', 'Networking', 1699.00);
