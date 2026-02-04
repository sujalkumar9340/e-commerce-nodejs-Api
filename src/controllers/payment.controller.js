const payment=require("../models/Payment.model")

const user= require("../models/user.model")

const paymentController=async(req,res)=>{
    try{
    const {productid,userId,Amount}=await req.body
    const userid=await user.Users.findbyId(userId)
    
     const username = userid.name
    const payreq = await payment.paymentModel.create(req.body)
    res.send(username,"paid successfully",payreq)
    }
    catch(error){
        res.send(error)
    }
}
module.exports={paymentController}