import mongoose from "mongoose";

const DBConnect = async()=>{

try{

    await mongoose.connect("mongodb+srv://admin:admin@usercrud.jus7dsp.mongodb.net/?appName=USERCRUD");
    
    console.log("Mongo DB Connected Successfully")

}   catch(error){

    console.log("Error in Mongo DB ",error.message)
}

}

export default DBConnect;








