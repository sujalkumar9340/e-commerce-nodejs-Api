const mongoose=require("mongoose")

const PaymentSchema= new mongoose.Schema({
    productid:{
        type:String,
        required:true
    },
    userId:{
        type:String,
        required:true
    },
    Amount:{
        type:String,
        required:true
    }
},{timestamps:true})

const paymentModel=mongoose.model("Payment",PaymentSchema)
module.export={paymentModel}