import data from './data.js';
import Listing from '../models/listing.js';
import mongoose from "mongoose";

const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

async function main() {
    try {
        await mongoose.connect(MONGO_URL);
        console.log("DB is connected successfully");

        // Seed data after connection
        await initDB();
        mongoose.connection.close();
    } catch (err) {
        console.log("Error in DB connection:", err);
    }
}

const initDB = async () => {
  try {
    await Listing.deleteMany({});
    
    // Add owner BEFORE inserting to database
    const dataWithOwner = data.map((obj) => ({
      ...obj, 
      owner: "68dcdfcfc3c11e381e87bfbe"
    }));
    
    let res = await Listing.insertMany(dataWithOwner);
    console.log("Data inserted:", res);
  } catch (err) {
    console.error("Error inserting data:", err);
  }
};
main();


