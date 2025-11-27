"use server"
import Razorpay from "razorpay"
import Payment from "@/models/Payment"
import Mongoose from "mongoose"
import User from "@/models/User"
import connectdb from '@/db/connectdb'

export const initiate = async (amount, email, paymentform) => {

  await connectdb()
  let user = await User.findOne({ email: email })
  const secret = user.razorpaysecret
  var instance = new Razorpay({ key_id: user.razorpayid, key_secret: user.razorpaysecret })

  let options = {
    amount: Number.parseInt(amount),
    currency: "INR",
  }
  const order = await instance.orders.create(options)

  await Payment.create({
    oid: order.id,
    to_user: user.username,
    amount: amount,
    name: paymentform.name,
    message: paymentform.message,
  })
  return order
}


export const fetchuser = async (email) => {
  await connectdb()
  let user = await User.findOne({ email: email }).lean()
  if (!user) return null

  return {
    ...user,
    _id: user._id.toString()
  }
}

export const fetchuserByUsername = async (username) => {
  await connectdb()
  let user = await User.findOne({ username: username }).lean()
  if (!user) return null

  return {
    ...user,
    _id: user._id.toString()
  }
}

export const fetchpayments = async (username) => {
  await connectdb()
  let payments = await Payment.find({ to_user: username, done: true }).sort({ amount: -1 }).limit(8).lean()

  return payments.map(payment => ({
    ...payment,
    _id: payment._id.toString()
  }))
}

export const updateProfile = async (data, oldusername) => {
  await connectdb();
  let cdata = Object.fromEntries(data)
  
  if (oldusername !== cdata.username) {
    let u = await User.findOne({ username: cdata.username })
    if (u) {
      return { success: false, message: "username already exist" }
    }
  }
  
  try {
    await User.updateOne({ email: cdata.email }, cdata)
    return { success: true, message: "Profile updated successfully" }
  } catch (error) {
    return { success: false, message: error.message }
  }
}


export default initiate