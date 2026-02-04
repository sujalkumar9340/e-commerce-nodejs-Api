const products =require( "../models/product.model")


exports.product=async(req,res)=>{
  try{
     const userproduct=req.body
     const createproduct=await products.productmodels.create(userproduct)

     res.send("createproduct crear")
  }
  catch(error){
    // console.log(error)
    res.send(error)
  }



}