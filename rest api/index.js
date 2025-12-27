const express=require('express');
const fs=require('fs');
const path=require('path')
const URL = require('./models/url'); // adjust path if needed
// const mongoose=require("mongoose");

const { connectMongoDb }=require('./connection')
const userRouter=require('./routes/user');
const {logReqRes}=require("./middlewares");

const app=express();
const PORT=8000;
//Connection
connectMongoDb("mongodb://127.0.0.1:27017/shr-app-1").then(()=>console.log("mongodb connected"));
// mongoose.
// connect('mongodb://127.0.0.1:27017/shr-app-1')
// .then(()=>console.log('MongoDB Connected'))
// .catch((err)=>console.log("Mongo Error",err));

app.set("view engine","ejs");
app.set('views',path.resolve("./views"));

app.get('/test',async(req ,res)=>{
    const allUrls=await URL.find({});
    console.log(allUrls);
    return res.render('home',{
        urls:allUrls,
    });
});

//middleware-plugin
app.use(express.urlencoded({extended:false}));

app.use(logReqRes("log.txt"));

//Routes
app.use("/user",userRouter);

app.listen(PORT,()=> console.log(`server started at Port:${PORT}`))