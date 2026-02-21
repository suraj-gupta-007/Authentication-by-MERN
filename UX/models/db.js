const mongoose = require('mongoose');
require('dotenv').config();
const DB_url = process.env.url;

mongoose.connect(DB_url);
const db = mongoose.connection;

db.on('connected',()=>{
    console.log('Connected to MongoDB server');
})

db.on('err',()=>{
    console.log('Mongodb connection err',err);
})

db.on('disconnected',()=>{
    console.log('DisConnected to MongoDB server');
})

module.exports = db;