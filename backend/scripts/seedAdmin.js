const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

// MongoDB connection
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB Connected');
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

// User Schema (simplified for seeding)
const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  role: String,
  studentId: String,
  department: String,
}, { timestamps: true });

const User = mongoose.model('User', userSchema);

const seedAdmin = async () => {
  await connectDB();

  try {
    // Check if admin already exists
    const existingAdmin = await User.findOne({ email: 'admin@campus.edu' });

    if (existingAdmin) {
      console.log('Admin user already exists');
      process.exit(0);
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('admin123', salt);

    // Create admin user
    const admin = await User.create({
      name: 'Campus Admin',
      email: 'admin@campus.edu',
      password: hashedPassword,
      role: 'admin',
      department: 'Administration',
    });

    console.log('Admin user created successfully:');
    console.log(`  Email: admin@campus.edu`);
    console.log(`  Password: admin123`);
    console.log(`  ID: ${admin._id}`);

    process.exit(0);
  } catch (error) {
    console.error('Error seeding admin:', error);
    process.exit(1);
  }
};

seedAdmin();

