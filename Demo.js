const registerUser=require('./Registration');
const os=require('os');
const fs=require('fs');
const express = require('express');
// function helloWorld(){
//   console.log("Hello World");
// }

// helloWorld();


// const isExisting = registerUser.CheckForUser()
// if(isExisting){
//   console.log("user is registered");
// }
// else{
//   registerUser.registerUser()
// }

// console.log(os.hostname());
// console.log(os.freemem());


// fs.writeFile('./sample.txt','Changing fs module', (err) =>{
//   if(err){
//     console.log('Error occured');
//     return
//   }
//   console.log('File created successfully');
// })

// fs.readFile('./sample.txt','utf8',(err, data)=>{
//   if(err){
//     console.log("Error occurred");
//     return
//   }
//   console.log('Data in file: ',data);
// })


const app = express();

app.get('/',(req,res)=>{
  console.log(req);
  res.send("Hey welcome to the server");
})

app.get('/saybye',(req,res)=>{
  console.log("Incoming requests");
  res.send("okay bye");
})

app.post('/saybye',(req,res)=>{
  console.log("Post route");
  res.send("Post route");
})

app.post('/postUserDetails',(req,res)=>{
  console.log("Post user Details");
  res.send("Post User Details");
})

app.put('/updateUserDetails',(req,res)=>{
  console.log("Upgrade user Details");
  res.send("Upgrade User Details");
})

// app.delete('/deleteUserDetails',(req,res)=>{
//   console.log("Delete User details");
//   res.send("Delete user Details");
// })




app.listen(3000, ()=>{
  console.log("Your server is running");
})








