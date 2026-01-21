const { pool, initDatabase } = require('./db');

const sampleProducts = [
  {
    name: 'Laptop Pro 15"',
    description: 'High-performance laptop with 16GB RAM and 512GB SSD',
    price: 1299.99,
    category: 'Electronics',
    stock: 25,
    image_url: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400'
  },
  {
    name: 'Wireless Mouse',
    description: 'Ergonomic wireless mouse with precision tracking',
    price: 29.99,
    category: 'Electronics',
    stock: 150,
    image_url: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400'
  },
  {
    name: 'Mechanical Keyboard',
    description: 'RGB backlit mechanical keyboard with blue switches',
    price: 89.99,
    category: 'Electronics',
    stock: 75,
    image_url: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400'
  },
  {
    name: 'USB-C Hub',
    description: '7-in-1 USB-C hub with HDMI, USB 3.0, and SD card reader',
    price: 45.99,
    category: 'Electronics',
    stock: 100,
    image_url: 'https://images.unsplash.com/photo-1625948515291-69613efd103f?w=400'
  },
  {
    name: 'Noise Cancelling Headphones',
    description: 'Premium wireless headphones with active noise cancellation',
    price: 249.99,
    category: 'Audio',
    stock: 50,
    image_url: 'https://images.unsplash.com/photo-1545127398-14699f92334b?w=400'
  },
  {
    name: 'Bluetooth Speaker',
    description: 'Portable waterproof speaker with 12-hour battery life',
    price: 79.99,
    category: 'Audio',
    stock: 80,
    image_url: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400'
  },
  {
    name: 'Webcam 1080p',
    description: 'Full HD webcam with autofocus and built-in microphone',
    price: 69.99,
    category: 'Electronics',
    stock: 60,
    image_url: 'https://images.unsplash.com/photo-1589003077984-894e133dabab?w=400'
  },
  {
    name: 'External SSD 1TB',
    description: 'Ultra-fast portable SSD with USB-C connectivity',
    price: 139.99,
    category: 'Storage',
    stock: 45,
    image_url: 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=400'
  },
  {
    name: 'Smartphone Stand',
    description: 'Adjustable aluminum phone stand for desk',
    price: 19.99,
    category: 'Accessories',
    stock: 200,
    image_url: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400'
  },
  {
    name: 'LED Desk Lamp',
    description: 'Smart LED lamp with touch control and USB charging port',
    price: 34.99,
    category: 'Accessories',
    stock: 90,
    image_url: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400'
  },
  {
    name: 'Monitor 27" 4K',
    description: '4K UHD monitor with HDR support and 60Hz refresh rate',
    price: 399.99,
    category: 'Electronics',
    stock: 30,
    image_url: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400'
  },
  {
    name: 'Laptop Sleeve',
    description: 'Waterproof laptop sleeve with extra pockets',
    price: 24.99,
    category: 'Accessories',
    stock: 120,
    image_url: 'https://images.unsplash.com/photo-1617886322217-58d3a3a6d8de?w=400'
  },
  {
    name: 'Wireless Charger',
    description: 'Fast wireless charging pad compatible with Qi devices',
    price: 29.99,
    category: 'Accessories',
    stock: 110,
    image_url: 'https://images.unsplash.com/photo-1591290619762-c588fc821815?w=400'
  },
  {
    name: 'Cable Organizer',
    description: 'Desktop cable management system with clips',
    price: 14.99,
    category: 'Accessories',
    stock: 180,
    image_url: 'https://images.unsplash.com/photo-1625948515291-69613efd103f?w=400'
  },
  {
    name: 'Gaming Mouse Pad',
    description: 'Extended RGB gaming mouse pad with non-slip base',
    price: 24.99,
    category: 'Gaming',
    stock: 95,
    image_url: 'https://images.unsplash.com/photo-1614206363986-c23a17ed0a90?w=400'
  }
];

async function seedProducts() {
  let connection;
  try {
    console.log('Starting product seeder...');
    
    // Initialize database
    await initDatabase();
    
    connection = await pool.getConnection();
    
    // Clear existing products (optional - uncomment if you want to reset)
    // await connection.query('TRUNCATE TABLE products');
    // console.log('Cleared existing products');
    
    // Check if products already exist
    const [existingProducts] = await connection.query('SELECT COUNT(*) as count FROM products');
    if (existingProducts[0].count > 0) {
      console.log(`Database already has ${existingProducts[0].count} products.`);
      console.log('Skipping seeding. Delete products first if you want to reseed.');
      connection.release();
      process.exit(0);
    }
    
    // Insert sample products
    let insertedCount = 0;
    for (const product of sampleProducts) {
      await connection.query(
        'INSERT INTO products (name, description, price, category, stock, image_url) VALUES (?, ?, ?, ?, ?, ?)',
        [product.name, product.description, product.price, product.category, product.stock, product.image_url]
      );
      insertedCount++;
      console.log(`Inserted: ${product.name}`);
    }
    
    console.log(`\n✅ Successfully seeded ${insertedCount} products!`);
    connection.release();
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding products:', error);
    if (connection) connection.release();
    process.exit(1);
  }
}

seedProducts();
