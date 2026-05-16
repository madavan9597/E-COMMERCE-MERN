import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";
import Product from "./model/productschema.js";
import router from "./Routes/ProductRoutes.js";
import {notfound,errormiddleware} from "./Middleware/errorhandling.js"

const app = express();

app.use(cors())   //the app.use is runs first because it was stored in goloblay and synchrouns way   //MIDDLEWARE   

connectDB()


const port = 5000;

app.get("/", (req, res) => {
  res.send("Hello World");                  //then the reaming request are runs after the app.use()
});

app.use("/api/products",router)     //MIDDLEWARE


app.use(notfound)        //this MIDDLEWARE is used after the above request done 
app.use(errormiddleware)

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
}); 