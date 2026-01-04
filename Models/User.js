

import mongoose from "mongoose";


const UserSchema = mongoose.Schema(
    {


        UserName:{
            type:String,
            required:true,
            trim:true
        },

        UserEmail:{
            type:String,
            trim:true,
            unique:true,
            required:true
        },

        UserPassword:{
            type:String,
            trim:true,
            required:true
        }

    }
)

var UserStructure =   mongoose.model("UserData",UserSchema);

export default UserStructure;