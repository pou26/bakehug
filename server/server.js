import dotenv from "dotenv";
import mongoose from "mongoose";
import app from "./app.js";

dotenv.config();

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb+srv://poushaliaich1999_db_user:jwnkoNoVWw3gf4SE@clusterbakehug.nuxpvrq.mongodb.net/BakeHug?retryWrites=true&w=majority' ;


if (!MONGO_URI) {
  console.error("Environment variable MONGO_URI is not defined. Please set it in your .env file or your environment.");
  process.exit(1);
}

async function start() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("MongoDB connected");

    app.listen(PORT, () => {
      console.log(`🚀 BakeHug API running on port ${PORT}`);
    });
  } catch (err) {
    console.error("Server start error:", err);
    if (err.name === 'MongooseServerSelectionError') {
      console.error(
        "Unable to connect to MongoDB. " +
          "Check that your MONGO_URI is correct and that your MongoDB Atlas cluster allows connections from your current IP address.\n" +
          "You may need to add your IP to the Atlas network access whitelist or use a local MongoDB instance."
      );
    }
    process.exit(1);
  }
}

start();