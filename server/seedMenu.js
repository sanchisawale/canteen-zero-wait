
const mongoose = require('mongoose');
require('dotenv').config();

const FoodItem = require('./models/FoodItem');
const MENU_ITEMS = require('./data/menuData');

const seedMenu = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB!');

    const operations = MENU_ITEMS.map((item) => ({
      updateOne: {
        filter: { id: item.id },
        update: {
          $set: {
            ...item,
            isAvailable: true
          }
        },
        upsert: true
      }
    }));

    const result = await FoodItem.bulkWrite(operations);

    console.log('Menu seeding completed!');
    console.log(`Items inserted: ${result.upsertedCount}`);
    console.log(`Items updated: ${result.modifiedCount}`);

  } catch (error) {
    console.error('Menu seeding failed:', error.message);

  } finally {
    await mongoose.disconnect();
    console.log('MongoDB connection closed.');
  }
};

seedMenu();
