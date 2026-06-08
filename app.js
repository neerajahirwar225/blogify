require("dotenv").config();

const path=require("path");
const express=require("express");
const userRoute=require("./routes/user");
const blogRoute=require("./routes/blog");
const mongoose=require("mongoose");
const cookieParser=require("cookie-parser");
const { checkForAuthenticationCookies } = require("./middlewares/authentication");
const app=express();
const PORT=process.env.PORT || 8000 ;

const Blog=require("./models/blog")

mongoose.connect(process.env.MONGO_URL)
    .then((err)=>console.log("MongoDB Connected"));

app.set("view engine","ejs");
app.set("views",path.resolve("./views"));

app.use(express.urlencoded({extended:false}));

app.use(cookieParser());
app.use(checkForAuthenticationCookies("token"));
app.use(express.static("public"));

app.get("/",async(req,res)=>{
    const allBlogs=await Blog.find({});
    res.render("home",{
        user:req.user,
        blogs:allBlogs,
    });
})

app.use("/user",userRoute);
app.use("/blog",blogRoute);

app.listen(PORT,()=>console.log(`Server Started at PORT : ${PORT}`));