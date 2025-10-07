"use server"
import NextAuth from 'next-auth'
import Mongoose from 'mongoose'
import User from '@/models/User'
import connectdb from '../../../../db/connectdb'
import Payment from '../../../../models/Payment'
import GithubProvider from "next-auth/providers/github"

export const authOptions = NextAuth({
  providers: [
    // OAuth authentication providers...
    GithubProvider({
      clientId: process.env.GITHUB_ID,
      clientSecret: process.env.GITHUB_SECRET     
    }), 
] , // ...add more providers here 
callbacks: {
  async signIn({ user, account, profile, email, credentials }) {
   if(account.provider === "github"){

    //connect to database
    // const client = await Mongoose.connect("mongodb://localhost:27017/my-tea")
    // const db = Mongoose.connection.db;
    await connectdb()
    console.log("connected to db")
   //check if user exists
   const existingUser = await User.findOne({ email: user.email })

   if(!existingUser){
    //create new user
    const newUser = await User.create({
      email: user.email,
      // username: user.email.split("@")[0],
      username: user.name
    })
  }
    return true

  }
}
},
async session({ session, user, token }) {
  const dbuser = await User.findOne({ email: session.user.email })
  console.log(dbuser)
  session.user.name = dbuser.username
  
      return session
    },
});



export { authOptions as GET, authOptions as POST }