const mongoose = require('mongoose')
const DB_URL = process.env.DB_URL || "mongodb://localhost:27017/lorekeeper"

// Script for using Mongoose to connect to a MongoDB database.
const dbConnect = async () => {
    try {
        mongoose.set("strictQuery", true)
        await mongoose.connect(DB_URL, {
            useUrlParser: true,
            useUnifiedTopology: true
        })
        console.log("Connected to MongoDB successfully.")
    } catch (error) {
        console.error("Error connecting to MongoDB:", error)
    }
}

// Export the dbConnect function and mongoose object.
module.exports = { dbConnect, mongoose }