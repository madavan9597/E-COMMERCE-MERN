import mongoose from "mongoose";

const usersechma = new mongoose.Schema({
    name: {
        type: String,
        requried: true
    },
    email: {
        type: String,
        requried: true,
        unique: true,

    },
    password: {
        type: String,
        requried: true,
    },
    isadmin: {
        type: Boolean,
        default: false
    }
}, {
    timestamps: true
})

const User = mongoose.model("User",usersechma)                  //this "mongoose.model is used for export the sechema"


export default User;