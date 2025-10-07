import React from 'react'
import mongoose from 'mongoose'
import connectDb from '@/db/connectdb';
const { Schema , model } = mongoose;

const UserSchema = new Schema({
    name: { type: String},
    email: { type: String,required:true, unique: true },
    username: { type: String, required: true, unique: true },
    profilepic: { type: String},
    coverpic: { type: String},
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now },
     razorpayid: { type : String },
     razorpaysecret: { type : String },
});

export default mongoose.models.User ||  model('User', UserSchema);
