const express= require('express')
const moongoose = require('mongoose')

const connectDB = async()=>{

    await moongoose.connect(process.env.MONGO)
    .then(()=>{
        console.log("Database connected successfully")
    })
}
module.exports = connectDB