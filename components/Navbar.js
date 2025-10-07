"use client"
import React ,{useState,useEffect} from 'react'
import { useSession, signIn, signOut } from "next-auth/react"
import Link from 'next/link'
import { useRouter } from 'next/navigation'

const Navbar = () => {
  const { data: session } = useSession()
  const [showdropdown, setshowdropdown] = useState(false)
  const router = useRouter()

  // useEffect(() => {
  //   if (!session) {
  //       router.push('/login')
  //     }
  // }, [session,router])
  


  return (
    <nav className='flex justify-between items-center h-15 bg-slate-800 text-white'>
      <Link href={"/"}>
        <div className="logo text-lg font-bold ">My-Tea</div>
      </Link>
      {/* <ul className='flex space-x-4 '>
        <li>Home</li>
        <li>About</li>
        <li>Contact</li>
        <li>Login</li>
        <li>Sign-Up</li>
      </ul> */}

      <div className='relative'>
        {session && <>
          <button onClick={()=>setshowdropdown(!showdropdown)} onBlur={()=>setTimeout(() => {
            setshowdropdown(false)
          }, 220)}
          id="dropdownDefaultButton" data-dropdown-toggle="dropdown" className="text-white bg-blue-700 hover:bg-blue-800 
          focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium 
          rounded-lg text-sm px-5 py-2.5 text-center inline-flex items-center
           dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800 mx-4"
            type="button">Welcome {session.user.email} <svg className="w-2.5 h-2.5 ms-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 10 6">
            <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m1 1 4 4 4-4" />
          </svg>
          </button>

          {/* <!-- Dropdown menu --> */}
          <div id="dropdown" className={`z-10 ${showdropdown?" ":"hidden"} bg-white divide-y
           divide-gray-100 rounded-lg absolute left-[100px]
           shadow-sm w-44 dark:bg-gray-700`}>
            <ul className="py-2 text-sm text-gray-700 dark:text-gray-200" aria-labelledby="dropdownDefaultButton">
              <li>
                <Link href="/dashboard" className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white">Dashboard</Link>
              </li>
              <li>
                <Link href={`/${session.user.name}`} className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white">Your page</Link>
              </li>
              <li>
                <Link onClick={()=> signOut()} href="" 
                className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600
                 dark:hover:text-white">Sign out</Link>
              </li>
            </ul>
          </div>
        </>
        }

        {/* {session && <Link href={`/dashboard`}>
          <button className='text-white bg-gradient-to-r
         from-purple-500 to-pink-500 hover:bg-gradient-to-l focus:ring-4 
         focus:outline-none focus:ring-purple-200 dark:focus:ring-purple-800 
          font-medium rounded-lg text-sm px-5 py-2.5 text-center
          me-2 mb-2'>
            Dashboard
          </button>
        </Link>
        } */}
        {session &&
          <button className='text-white bg-gradient-to-r
         from-purple-500 to-pink-500 hover:bg-gradient-to-l focus:ring-4 
         focus:outline-none focus:ring-purple-200 dark:focus:ring-purple-800 
          font-medium rounded-lg text-sm px-5 py-2.5 text-center
          me-2 mb-2' onClick={() => signOut()}>
            logout
          </button>

        }
        {!session &&
          <Link href={"/login"}>
            <button type="button" className="text-white bg-gradient-to-r
         from-purple-500 to-pink-500 hover:bg-gradient-to-l focus:ring-4 
         focus:outline-none focus:ring-purple-200 dark:focus:ring-purple-800 
          font-medium rounded-lg text-sm px-5 py-2.5 text-center
          me-2 mb-2" >Login</button>
          </Link>
        }
      </div>
    </nav>
  )
}

export default Navbar
