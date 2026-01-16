require('dotenv').config();
const mongoose = require('mongoose');
const Lead = require('./models/Lead');

// Data Arrays for Random Generation
const firstNames = ['Aarav', 'Vivaan', 'Aditya', 'Vihaan', 'Arjun', 'Sai', 'Reyansh', 'Ayaan', 'Krishna', 'Ishaan', 'Diya', 'Saanvi', 'Ananya', 'Aadhya', 'Pari', 'Sia', 'Myra', 'Riya', 'Vani', 'Meera'];
const lastNames = ['Sharma', 'Verma', 'Gupta', 'Malhotra', 'Bhatia', 'Mehta', 'Joshi', 'Nair', 'Patel', 'Reddy', 'Singh', 'Kapoor', 'Chopra', 'Saxena', 'Iyer'];
const sources = ['Website', 'Referral', 'Social Media', 'Ads', 'Other'];
const statuses = ['New', 'Contacted', 'Qualified', 'Lost', 'Closed'];

// Connect to DB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB Connected for Seeding'))
  .catch(err => {
    console.error(err);
    process.exit(1);
  });

// Random Helper
const getRandom = (arr) => arr[Math.floor(Math.random() * arr.length)];

const seedData = async () => {
  try {
    // 1. Clear existing data
    await Lead.deleteMany();
    console.log('🗑️  Existing data cleared...');

    // 2. Generate 500 Dummy Leads
    const leads = [];
    for (let i = 0; i < 500; i++) {
      const fName = getRandom(firstNames);
      const lName = getRandom(lastNames);
      
      leads.push({
        name: `${fName} ${lName}`,
        email: `${fName.toLowerCase()}.${lName.toLowerCase()}${i}@example.com`, // Unique email logic
        phone: `98${Math.floor(10000000 + Math.random() * 90000000)}`, // Random Indian mobile format
        status: getRandom(statuses),
        source: getRandom(sources),
        createdAt: new Date(Date.now() - Math.floor(Math.random() * 10000000000)) // Random past date
      });
    }

    // 3. Insert into DB
    await Lead.insertMany(leads);
    console.log(`🌱 Successfully seeded ${leads.length} leads!`);
    
    process.exit();
  } catch (error) {
    console.error('❌ Seeding Error:', error);
    process.exit(1);
  }
};

seedData();