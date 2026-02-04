const mongoose=require("mongoose")
const  productschema=new mongoose.Schema(

    {
        name:{
            type:String,
            required: true
        },
        product_type:{
            type:String,
             required:true
        },
        Rate:{
            type:Number,
            required:true
        }
    },
    {timestamps:true}
)
exports.productmodels=mongoose.model("produt8s",productschema)