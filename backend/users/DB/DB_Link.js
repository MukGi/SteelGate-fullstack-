import mongoose from "mongoose";
import 'dotenv/config'

const URL = process.env.URL

export const DB_Connect = async ()=>{
    try {
        await mongoose.connect(URL)
        .then(console.log(`Database Connection Successful`))
    } catch (e) {
        console.log('DB Connection Failed')
    }
}