const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const MenuItem = require('./models/MenuItem');

dotenv.config();

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    // Clear existing data
    await User.deleteMany();
    await MenuItem.deleteMany();
    console.log('Cleared existing data');

    // Create admin user
    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@restaurant.com',
      password: 'admin123',
      role: 'admin',
      phone: '9999999999',
    });
    console.log('Admin created:', admin.email);

    // Create regular user
    const user = await User.create({
      name: 'John Doe',
      email: 'user@restaurant.com',
      password: 'user123',
      role: 'user',
      phone: '8888888888',
    });
    console.log('User created:', user.email);

    // Create menu items
    const menuItems = [
      { name: 'Dhokla', description: 'Steam-cooked fermented batter of rice and chickpea splits', price: 150, category: 'Gujarati', isVegetarian: true, image: 'https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=400' },
      { name: 'Paneer Tikka', description: 'Grilled cottage cheese marinated in spiced yogurt', price: 280, category: 'Punjabi', isVegetarian: true, image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d6?w=400' },
      { name: 'Masala Dosa', description: 'Crispy rice crepe filled with spiced potato mash', price: 180, category: 'South Indian', isVegetarian: true, image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=400' },
      { name: 'Hakka Noodles', description: 'Stir-fried noodles with crunchy vegetables and soy sauce', price: 220, category: 'Chinese', isVegetarian: true, image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=400' },
      { name: 'Pad Thai', description: 'Stir-fried rice noodles with eggs, tofu, and peanuts', price: 320, category: 'Thai', isVegetarian: true, image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=400' },
      { name: 'Pizza Margherita', description: 'Classic pizza with tomato sauce, mozzarella, and basil', price: 350, category: 'Italian', isVegetarian: true, image: 'https://images.unsplash.com/photo-1574071318508-1cdbad80ad38?w=400' },
      { name: 'Veg Tacos', description: 'Soft tortillas with beans, salsa, and fresh toppings', price: 260, category: 'Mexican', isVegetarian: true, image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400' },
      { name: 'Gulab Jamun', description: 'Soft milk-solid dumplings soaked in sugar syrup', price: 120, category: 'Desserts', isVegetarian: true, image: 'https://images.unsplash.com/photo-1666873740765-bfe6c8e8b9f0?w=400' },
      { name: 'Mango Lassi', description: 'Chilled yogurt-based drink with fresh mango', price: 120, category: 'Beverages', isVegetarian: true, image: 'https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?w=400' },
    ];

    await MenuItem.insertMany(menuItems);
    console.log('Menu items created:', menuItems.length);

    console.log('\n✅ Seed completed successfully!');
    console.log('Admin: admin@restaurant.com / admin123');
    console.log('User:  user@restaurant.com / user123');

    process.exit(0);
  } catch (error) {
    console.error('Seed error:', error.message);
    process.exit(1);
  }
};

seedData();
