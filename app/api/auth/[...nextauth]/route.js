"use server"
import NextAuth from 'next-auth'
import Mongoose from 'mongoose'
import User from '@/models/User'
import connectdb from '../../../../db/connectdb'
import Payment from '../../../../models/Payment'
import GithubProvider from "next-auth/providers/github"

export const authOptions = NextAuth({
  providers: [
    GithubProvider({
      clientId: process.env.GITHUB_ID,
      clientSecret: process.env.GITHUB_SECRET     
    }), 
  ],
  callbacks: {
    async signIn({ user, account, profile, email, credentials }) {
      if(account.provider === "github"){
        await connectdb()
        console.log("connected to db")
        
        const existingUser = await User.findOne({ email: user.email })

        if(!existingUser){
          const newUser = await User.create({
            email: user.email,
            username: user.name
          })
        }
        return true
      }
    },
    
    async jwt({ token, user, trigger, session }) {
      // On sign in, add user info to token
      if (user) {
        token.email = user.email
      }
      
      // When session is updated manually via update()
      if (trigger === "update") {
        await connectdb()
        const dbuser = await User.findOne({ email: token.email })
        if(dbuser) {
          token.name = dbuser.username
        }
      }
      
      return token
    },
    
    async session({ session, token }) {
      await connectdb()
      
      // Fetch fresh username from database every time
      const dbuser = await User.findOne({ email: session.user.email })
      console.log(dbuser, "this is username data")
      
      if(dbuser){
        session.user.name = dbuser.username
      }
      
      return session 
    },
  }
});

export { authOptions as GET, authOptions as POST }