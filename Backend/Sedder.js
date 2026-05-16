import products from "./data/products.js"
import users from "./data/users.js"
import Product from "./model/productschema.js"
import User from "./model/usermodel.js"

import connectDB from "./config/db.js"


connectDB()


const importdata = async () => {
    try {

        await User.deleteMany()               //this is used to delete the exisisted items in the DB
        await Product.deleteMany()

        const createUser = await User.insertMany(users)                         //these two commonds are used to insert data on the db like inserting 

        const adminuser = createUser[0]._id

        const sampelproducts = products.map((product) => {    //this is used for inserting the ADMIN user to every products so they can CRUD operations every products 
            return { ...product, user: adminuser }              //and also used to push all the products to the sampleproducts container so we can simply push this into our db 
        })

        await Product.insertMany(sampelproducts)

        console.log("user and products data are succssfully imported")

        process.exit()   //it skip the process
    }

    catch (err) {
        console.log(err)

        process.exit(1)  //to kill the DB

    }
}

const destroydata = async () => {
    try {
        await User.deleteMany()
        await Product.deleteMany()

        console.log("data destroyed successfully")
        process.exit()


    }

    catch (err) {
        console.log(err)

        process.exit(1)

    }
}


if(process.argv[2]==="-d"){
    destroydata()
}
else{
    importdata()
}