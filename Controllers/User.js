


import UserStructure from '../Models/User.js'

// API - http://localhost:5000/
// METHOD - GET
// DESCRIPTION : GET ALL USER DATA


export const  ShowUser = async(req,res)=>{
  var allUser =  await  UserStructure.find();
    return res.send(allUser)
}


// API - http://localhost:5000/adduser
// METHOD - POST
// DESCRIPTION : ADD SINGLE USER DATA

export const AddUser = async (req,res)=>{
    
    await UserStructure.create(req.body);

    return res.send("Data Added Successfully")
}




// API - http://localhost:5000/deleteuser/695ab12a0663a9980ae2cadd
// METHOD - DELETE
// DESCRIPTION : DELETE SINGLE USER DATA

export const DeleteUser = async (req,res)=>{
    var userID = req.params.id;
  

   await UserStructure.findByIdAndDelete(userID);   

    return res.send("This ID is Deleted "+userID)
}


// API - http://localhost:5000/updateuser/:id
// http://localhost:5000/updateuser/695ab57426f389488a3e126a
// METHOD - PUT
// DESCRIPTION : UPDATE SINGLE USER DATA

export const UpdateUser = async(req,res)=>{
    var User_id = req.params.id;

    var updatedData = req.body;

  await UserStructure.findByIdAndUpdate(User_id  , { $set : updatedData}  )
  
    return res.send("User id is "+User_id+"  new data is "+updatedData)
}





