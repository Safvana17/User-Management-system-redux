
const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        const uri = process.env.MONGO_URI;
        console.log("MONGO_URI =>", uri);

        if (!uri) {
            throw new Error("MONGO_URI missing from .env");
        }

        await mongoose.connect(uri);
        console.log("Database connected");
    } catch (err) {
        console.log("DB ERROR:", err.message);
        process.exit(1);
    }
};

module.exports = connectDB;
