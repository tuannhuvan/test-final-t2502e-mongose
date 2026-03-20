const { MongoClient } = require('mongodb');
require('dotenv').config();

// Lấy URI từ file .env
const uri = process.env.MONGODB_URI;
const client = new MongoClient(uri);

async function connectDB() {
    try {
        await client.connect();
        // Lấy tên Database từ URI hoặc mặc định
        return client.db(); 
    } catch (error) {
        console.error("Lỗi kết nối MongoDB:", error);
        process.exit(1);
    }
}

module.exports = connectDB;