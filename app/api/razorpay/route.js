import { NextResponse } from "next/server";
import { validatePaymentVerification } from "razorpay/dist/utils/razorpay-utils";
import Payment from "@/models/Payment";
import connectdb from '@/db/connectdb'
import User from "@/models/User";
import Razorpay from "razorpay";

export const POST = async (request) => {
    await connectdb() 
    let body = await request.formData();
    body = Object.fromEntries(body)
    //check if razorpay id is present on the server
    let p = await Payment.findOne({ oid: body.razorpay_order_id})
    if (!p) {
        return NextResponse.json({success:false , message:"Order Id not found"},{status:400});
        // return NextResponse.error({ error: "Order not found" }, { status: 404 });
    }
    //fetch the user who is getting the money\\

    let user = await User.findOne({username:p.to_user})
    const secret = user.razorpaysecret

    let xx = validatePaymentVerification({ "order_id": body.razorpay_order_id, "payment_id": body.razorpay_payment_id },
         body.razorpay_signature , secret);

    if (xx) {
        // p.status = "paid"
        // p.razorpay_payment_id = body.razorpay_payment_id
        // await p.save()   
         const updatedPayment = await Payment.findOneAndUpdate({oid: body.razorpay_order_id}, {done: "true"}, {new: true})
        // const paymentupdate = { done: "true", new: "true" };
        // await Payment.findOneAndUpdate({ oid: body.razorpay_order_id }, paymentupdate);
        return NextResponse.redirect(`${process.env.NEXT_PUBLIC_URL}/${updatedPayment.to_user}?paymentdone=true`);
} else{
    return NextResponse.json({success:false , message:"Payment not verified"},{status:400});
}
}
