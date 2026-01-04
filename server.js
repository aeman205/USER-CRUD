import express from 'express';

import  {ShowUser, AddUser, UpdateUser, DeleteUser}  from './Controllers/User.js'

import DBConnect from './DB/DBCONNECTION.js';



const app = express();

app.use(express.json());


// API - http://localhost:5000/
// METHOD - GET
// DESCRIPTION : GET ALL USER DATA


app.get("/",ShowUser)

// API - http://localhost:5000/adduser
// METHOD - POST
// DESCRIPTION : ADD SINGLE USER DATA

app.post("/adduser", AddUser);

// API - http://localhost:5000/deleteuser
// METHOD - DELETE
// DESCRIPTION : DELETE SINGLE USER  DATA

app.delete('/deleteuser/:id', DeleteUser);

// API - http://localhost:5000/updateuser/:id
// METHOD - PUT
// DESCRIPTION : UPDATE SINGLE USER  DATA

app.put('/updateuser/:id',UpdateUser)


app.listen(5000, () => {
    DBConnect();
    console.log('Server is running on port 5000');
});

