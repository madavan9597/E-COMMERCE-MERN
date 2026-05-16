import mongoose from "mongoose";


//no need to declare id because the mangodb always creates id

const reveiewSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: "User"
    },
    name: {
        type: String,
        required: true
    },

    comment: {
        type: String,
        required: true,
    },

}, {
    timestamps: true
})

const productschema = new mongoose.Schema({

    user: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: "User"
    },
    name: {
        type: String,
        required: true
    },
    image: {
        type: String,
        required: true
    },
    rating: {
        type: Number,
        required: true,
        min: 1,
        max: 5,
    },
    description: {
        type: String,
        required: true

    },
    brand: {
        type: String,
        required: true
    },
    category: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true,
        default: 0
    },
    countInStock: {
        type: Number,
        required: true,
        default: 0
    },
    numReviews: {
        type: Number,
        requried: true,
        default: 0
    },
    reveiew: [reveiewSchema]



}, {
    timestamps: true            //timestamp is used for when the review is done on that time
})



const Product = mongoose.model("Product", productschema)    //this "mongoose.model is used for export the sechema"

export default Product

