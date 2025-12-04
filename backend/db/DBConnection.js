const mongoose = require("mongoose");

require("dotenv").config();

async function dbConnection() {
    const { MONGO_URI } = process.env;
    try {
        await mongoose.connect(
            MONGO_URI
            // "mongodb://127.0.0.1:27017/StudentEnroll"
        );
        console.log("DB Connected Succefully");
    } catch (error) {
        console.log(error.message);
    }
}

module.exports = dbConnection;
