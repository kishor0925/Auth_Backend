const mongoose = require('mongoose');

const uri = "mongodb+srv://auth:authjs@cluster0.ssnaawg.mongodb.net/kdb";

const connectDB = async () => {
    try {
        await mongoose.connect(uri);
        console.log('Mongoose connected');
    } catch (error) {
        console.log(error.message)
    }
}


module.exports = connectDB;
