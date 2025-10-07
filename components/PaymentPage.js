"use client"
import React, { useEffect, useState } from 'react'
import Script from 'next/script'
import initiate, { fetchpayments, fetchuser } from '@/action/useraction'
import { useSession, signIn, signOut } from 'next-auth/react'
import { ToastContainer , toast } from 'react-toastify'
import { useSearchParams } from 'next/navigation'
import { useRouter } from 'next/navigation'

const PaymentPage = ({ username }) => {
  //  useEffect(() => {
  //     if (!session) {
  //       router.push('/login')
  //     }
  //   }, [session, router])
  const [paymentform, setpaymentform] = useState({name: "", message: "", amount:""})
  const [currentuser, setcurrentuser] = useState({})
  const [Payments, setPayments] = useState([])
  const searchParams = useSearchParams()
  const router = useRouter()

  useEffect(() => {
    getdata()
  }, [])

  const { data: session } = useSession()
  const handleChange = (e) => {
    setpaymentform({ ...paymentform, [e.target.name]: e.target.value })
  }
   useEffect(() => {
      if (!session) {
        router.push('/login')
      }
    }, [session, router])

  useEffect(() => {
    if(searchParams.get("paymentdone") == "true"){
      toast('Payment Done!', {
      position: "top-right",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "dark",

    })}

    router.push(`/${username}`)
  }, [])
  


  const getdata = async (params) => {
    let a = await fetchuser(username)
    console.log(a)
    setcurrentuser(a)
    let dbpayments = await fetchpayments(username)
    console.log(dbpayments)
    setPayments(dbpayments)
  }

  const pay = async (amount) => {
    // get order id from backend
    let a = await initiate(amount, session?.user.name, paymentform)
    let orderId = a.id;
    var options = {
      "key": currentuser.razorpayid,    //process.env.NEXT_PUBLIC_KEY_ID ,// Enter the Key ID generated from the Dashboard
      "amount": "50000", // Amount is in currency subunits. 
      "currency": "INR",
      "name": "Let's buy a Chai", //your business name
      "description": "Test Transaction",
      "image": "https://example.com/your_logo",
      "order_id": orderId, // This is a sample Order ID. Pass the `id` obtained in the response of Step 1
      "callback_url": "http://localhost:3000/api/razorpay",
      "prefill": { //We recommend using the prefill parameter to auto-fill customer's contact information especially their phone number
        "name": "Gaurav Kumar", //your customer's name
        "email": "gaurav.kumar@example.com",
        "contact": "+919876543210" //Provide the customer's phone number for better conversion rates 
      },
      "notes": {
        "address": "Razorpay Corporate Office"
      },
      "theme": {
        "color": "#3399cc"
      }
    }
    
  
    var rzp1 = new Razorpay(options);
    rzp1.open();
  }

  return (
    <>

      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
      />
      <Script src="https://checkout.razorpay.com/v1/checkout.js"></Script>
      {/* <Script>
   {` var options = {
    "key": "YOUR_KEY_ID", // Enter the Key ID generated from the Dashboard
    "amount": "50000", // Amount is in currency subunits. 
    "currency": "INR",
    "name": "Acme Corp", //your business name
    "description": "Test Transaction",
    "image": "https://example.com/your_logo",
    "order_id": "order_9A33XWu170gUtm", // This is a sample Order ID. Pass the id obtained in the response of Step 1
    "callback_url": "https://eneqd3r9zrjok.x.pipedream.net/",
    "prefill": { //We recommend using the prefill parameter to auto-fill customer's contact information especially their phone number
        "name": "Gaurav Kumar", //your customer's name
        "email": "gaurav.kumar@example.com",
        "contact": "+919876543210" //Provide the customer's phone number for better conversion rates 
    },
    "notes": {
        "address": "Razorpay Corporate Office"
    },
    "theme": {
        "color": "#3399cc"
    }
}
var rzp1 = new Razorpay(options);
document.getElementById('rzp-button1').onclick = function(e){
    rzp1.open()
    e.preventDefault();
}`} 
</Script> */}



      <div className='cover w-full relative '>
        <img className='w-full h-[50vh] object-cover' src={currentuser?.coverpic || '/profilepic.jpg'} 
          alt="" />
        <div className='absolute right-[46%] -bottom-15 '>
          <img width={120} height={120} className='rounded-2xl border-2 border-white' src={currentuser?.profilepic || 'https://i.pinimg.com/236x/a0/8b/94/a08b94f2663e802dc814d2442c256a08.jpg'} 
 alt="" />
        </div>
      </div>
      <div className="info flex flex-col justify-center items-center mt-16 pb-4 gap-2">
        <div className='text-3xl font-bold'>
          @{username}
        </div>
        <div className='text-[14px]'>
          Creating Freestyle Raps and Chillhop Beats
        </div>
        <div className='text-stone-300 text-[14px]'>
          <span>{Payments.length} payments </span>
          <span>
            •  1,040 posts
          </span>
        </div>
        <div className='payment flex gap-3 w-[80%] mt-14'>
          <div className='supporters bg-slate-900 p-5 rounded-lg w-1/2 '>
            <h2 className='font-bold text-2xl my-5'>Supporters</h2>
            <ul className='mx-5 text-lg '>
              {Payments.length == 0 && <li>No payments yet</li>}
              {Payments.map((pay, i) => {
                return <li key={i} className='my-2 flex items-center gap-2'>
                  <img width={35} src="/avatar.gif" alt="" />
                  <span>{pay.name} donated <span className='font-bold'>₹{pay.amount / 100}</span> with a message "{pay.message}"</span>
                </li>
              })}
            </ul>
          </div>

          <div className="makepayment bg-slate-900 p-5 rounded-lg w-1/2">
            <h2>Make payment</h2>
            <div className='my-5 flex flex-col gap-2'>
              <input onChange={handleChange} value={paymentform.name ? paymentform.name : ""} className='bg-black p-2 rounded-lg w-full' name='name' type="text" placeholder='Enter your name' />
              <input onChange={handleChange} value={paymentform.message ? paymentform.message : ""} className='bg-black p-2 rounded-lg w-full' name='message' type="text" placeholder='Enter your massage' />
              <input onChange={handleChange} value={paymentform.amount ? paymentform.amount : ""} className='bg-black p-2 rounded-lg w-full' name='amount' type="number" placeholder='Enter Amount in $' />
              <button onClick={() => pay(paymentform.amount * 100)} type="button" className="text-gray-900 w-fit bg-[#F7BE38]
               hover:bg-[#F7BE38]/90 focus:ring-4 focus:outline-none focus:ring-[#F7BE38]/50
                font-medium rounded-lg text-sm px-5 py-2.5 text-center inline-flex items-center justify-center disabled:bg-slate-600
                 dark:focus:ring-[#F7BE38]/50 me-2 mb-2  " disabled={paymentform.name?.length < 3 || paymentform.message?.length < 4 || paymentform.amount?.length<1}>
                <svg className="w-4 h-4 me-2 -ms-1" aria-hidden="true" focusable="false" data-prefix="fab" data-icon="paypal" role="img"
                  xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><path fill="currentColor"
                    d="M111.4 295.9c-3.5 19.2-17.4 108.7-21.5 134-.3 1.8-1 2.5-3 2.5H12.3c-7.6 0-13.1-6.6-12.1-13.9L58.8 46.6c1.5-9.6 10.1-16.9 20-16.9 152.3 0 165.1-3.7 204 11.4 60.1 23.3 65.6 79.5 44 140.3-21.5 62.6-72.5 89.5-140.1 90.3-43.4 .7-69.5-7-75.3 24.2zM357.1 152c-1.8-1.3-2.5-1.8-3 1.3-2 11.4-5.1 22.5-8.8 33.6-39.9 113.8-150.5 103.9-204.5 103.9-6.1 0-10.1 3.3-10.9 9.4-22.6 140.4-27.1 169.7-27.1 169.7-1 7.1 3.5 12.9 10.6 12.9h63.5c8.6 0 15.7-6.3 17.4-14.9 .7-5.4-1.1 6.1 14.4-91.3 4.6-22 14.3-19.7 29.3-19.7 71 0 126.4-28.8 142.9-112.3 6.5-34.8 4.6-71.4-23.8-92.6z"></path></svg>
                Check out with PayPal
              </button>
              {/* auto amount suggestion */}
            </div>
            <div className="suggesamnt flex gap-2 mt-5">
              <button className='bg-purple-600 px-5 py-2 rounded-lg' onClick={() => pay(1500)}>₹15</button>
              <button className='bg-purple-600 px-5 py-2 rounded-lg' onClick={() => pay(2500)}>₹25</button>
              <button className='bg-purple-600 px-5 py-2 rounded-lg' onClick={() => pay(3500)}>₹35</button>
            </div>
          </div>



        </div>

      </div>
    </>
  )
}

export default PaymentPage
