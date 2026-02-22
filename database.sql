CREATE DATABASE IF NOT EXISTS manlova_db;
USE manlova_db;

-- Table for users
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table for products
CREATE TABLE IF NOT EXISTS products (
    id VARCHAR(50) PRIMARY KEY,
    title VARCHAR(100) NOT NULL,
    price INT NOT NULL,
    image TEXT,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table for orders
CREATE TABLE IF NOT EXISTS orders (
    id VARCHAR(50) PRIMARY KEY,
    user_id INT,
    customer_name VARCHAR(100),
    customer_phone VARCHAR(20),
    total_price INT NOT NULL,
    payment_method VARCHAR(50),
    delivery_method VARCHAR(50),
    address TEXT,
    notes TEXT,
    status VARCHAR(50) DEFAULT 'Awaiting Payment',
    order_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);

-- Table for order items
CREATE TABLE IF NOT EXISTS order_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id VARCHAR(50),
    product_id VARCHAR(50),
    product_title VARCHAR(100),
    size VARCHAR(50),
    price INT,
    qty INT,
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE
);

-- Insert initial products
INSERT IGNORE INTO products (id, title, price, image, description) VALUES
('chocolate', 'Chocolate Dream Cake', 350000, 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&h=800&fit=crop', 'Kue coklat premium dengan lapisan ganache Belgian yang kaya dan lembut.'),
('strawberry', 'Strawberry Delight', 320000, 'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=800&h=800&fit=crop', 'Kue strawberry segar dengan krim susu lembut yang manis.'),
('cupcakes', 'Premium Cupcakes', 180000, 'https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?w=800&h=800&fit=crop', 'Set 6 cupcakes premium dengan berbagai rasa pilihan.'),
('redvelvet', 'Red Velvet Classic', 380000, 'https://images.unsplash.com/photo-1616031037011-087000171abe?w=800&h=800&fit=crop', 'Kue red velvet klasik dengan cream cheese frosting yang creamy.'),
('macarons', 'French Macarons', 220000, 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=800&h=800&fit=crop', 'Box berisi 12 macaron khas Perancis dengan berbagai rasa pilihan.'),
('tiramisu', 'Tiramisu Supreme', 390000, 'https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=800&h=800&fit=crop', 'Tiramisu Italia autentik dengan mascarpone premium.');
