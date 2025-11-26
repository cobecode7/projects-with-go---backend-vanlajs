-- Create products table
CREATE TABLE IF NOT EXISTS products (
    id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(4))) || '-' || lower(hex(randomblob(2))) || '-' || lower(hex(randomblob(2))) || '-' || lower(hex(randomblob(2))) || '-' || lower(hex(randomblob(6)))),
    name TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    description TEXT,
    price REAL NOT NULL,
    compare_price REAL,
    cost_price REAL,
    sku TEXT UNIQUE,
    barcode TEXT,
    quantity INTEGER DEFAULT 0,
    category_id TEXT,
    is_active INTEGER DEFAULT 1,
    is_featured INTEGER DEFAULT 0,
    needs_shipping INTEGER DEFAULT 1,
    weight REAL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (category_id) REFERENCES categories(id)
);

-- Create index on slug
CREATE INDEX IF NOT EXISTS idx_products_slug ON products(slug);

-- Create index on category_id
CREATE INDEX IF NOT EXISTS idx_products_category_id ON products(category_id);

-- Create index on is_active
CREATE INDEX IF NOT EXISTS idx_products_is_active ON products(is_active);

-- Create index on is_featured
CREATE INDEX IF NOT EXISTS idx_products_is_featured ON products(is_featured);

-- Create index on sku
CREATE INDEX IF NOT EXISTS idx_products_sku ON products(sku);
