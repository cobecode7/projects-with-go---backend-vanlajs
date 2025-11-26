-- Create products table
CREATE TABLE IF NOT EXISTS products (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    description TEXT,
    price DECIMAL NOT NULL,
    compare_price DECIMAL,
    cost_price DECIMAL,
    sku TEXT UNIQUE,
    barcode TEXT,
    quantity INTEGER DEFAULT 0,
    category_id UUID,
    is_active BOOLEAN DEFAULT true,
    is_featured BOOLEAN DEFAULT false,
    needs_shipping BOOLEAN DEFAULT true,
    weight DECIMAL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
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
