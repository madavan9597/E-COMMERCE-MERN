import express from "express"
import Product from "../model/productschema.js";
import asynchandler from "../Middleware/asynchandler.js";


const router = express.Router()

router.get("/", asynchandler(async (req, res) => {

  const products =  await Product.find({})
  res.json(products)

}));


router.get("/instocks",asynchandler (async(req,res)=>{
   const product = await Product.find({ countInStock: { $gt: 0 } })
   res.json(product)
}))


router.get("/:id",asynchandler (async(req, res) => {
   const product = await Product.findById(req.params.id);              //findbyid method is used to find by id which is existed in the DB

   if(product){                      //used to check the item is existed in the DB
    res.json(product)
   }
   else{
      res.status(404).json({ message: "Product not found" });
   }
   
}));




export default router