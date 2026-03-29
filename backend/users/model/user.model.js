import mongoose from "mongoose";

const passwordSchema = mongoose.Schema({
    password:{
        type: String,
        required: [true,"Must Enter a password"]
    }
},{
    timestamps:true
})

const passwordModel = mongoose.model('passwordModel',passwordSchema, 'steelgates')

export default passwordModel