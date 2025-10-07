"use server"
import Razorpay from "razorpay"
import Payment from "@/models/Payment"
import Mongoose from "mongoose"
import User from "@/models/User"
import connectdb from '@/db/connectdb'

export const initiate = async (amount, to_username, paymentform) => {

  await connectdb()
  // let user = await User.findOne({username: to_username})
  let user = await User.findOne({ username: to_username })
  const secret = user.razorpaysecret
  var instance = new Razorpay({ key_id: user.razorpayid, key_secret: user.razorpaysecret })

  let options = {
    amount: Number.parseInt(amount),  // amount in the smallest currency unit
    currency: "INR",
  }
  const order = await instance.orders.create(options)

  //pending order in database
  await Payment.create({
    oid: order.id,
    to_user: to_username,
    amount: amount,
    name: paymentform.name,
    message: paymentform.message,
  })
  return order
}
export const fetchuser = async (username) => {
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
  let payments = await Payment.find({ to_user: username, done: true }).sort({ amount: -1 }).limit(8).lean().lean() //makes it a plain object (required for Next.js)

  // Convert all _id fields to strings
  return payments.map(payment => ({
    ...payment,
    _id: payment._id.toString()
  })) //Convert _id from MongoDB format to string
  // (Next.js can't handle MongoDB _id format)
}

export const updateProfile = async (data, oldusername) => {
  //let;s write here
  await connectdb();
  let cdata = Object.fromEntries(data)
  //before updating check if username is being available
  if (oldusername !== cdata.username) {
    let u = await User.findOne({ username: cdata.username })
    if (u) {
      return ("username already exist")
    }
  }
  await User.updateOne({ email: cdata.email }, cdata)
}



export default initiate