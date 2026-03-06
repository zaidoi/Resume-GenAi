const mongoose = require('mongoose')



async function connectDb(){
    try {
        mongoose.connect(process.env.MONGO_URI)
        console.log("Connected to Database")
    } catch (error) {
        console.log(`Database not connected ${error}` )
    }
}

module.exports = connectDb