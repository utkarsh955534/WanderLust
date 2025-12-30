const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const passportLocalMongoose = require("passport-local-mongoose").default;

const userSchema = new Schema({
    email:{
        type:String,
        required:true,
        unique:true
    }

});
userSchema.plugin(passportLocalMongoose); //adds username and password fields along with hashing and salting functionality
// console.log("passportLocalMongoose type:", typeof passportLocalMongoose);
module.exports = mongoose.model("User", userSchema);