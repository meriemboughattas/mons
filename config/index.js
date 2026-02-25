const express=require("express")
const app=express()
const PORT=5000
require('dotenv').config()
const connectDB=require("./config/connectDB")
const User=require("./models/user")
connectDB()

const insert=async()=>{
    try {
        const user= new User({name:"Mary",age:20,favoriteFoods:["couscous"]})
        await user.save()
    } catch (error) {
        console.log(error);
    }
}
//insert()

const insertMany=async()=>{
    try {
        await User.create([{name:"Hadjer",age:23,favoriteFoods:["burritos"]},
                      {name:"Youssef",age:22,favoriteFoods:["burritos"]}])
     
    } catch (error) {
        console.log(error);
    }
}
//insertMany()
const find=async()=>{
    try {
        const result= await User.find()
     console.log(result)
    } catch (error) {
        console.log(error);
    }
}
//find()

const findOne=async()=>{
    try {
        const result= await User.findOne({favoriteFoods:"pizza"})
     console.log(result)
    } catch (error) {
        console.log(error);
    }
}
//findOne()
const findbyid=async()=>{
    try {
        const result= await User.findById("69863c311a00b85982ffaa25")
     console.log(result)
    } catch (error) {
        console.log(error);
    }
}
//findbyid()
const findandpush=async()=>{
    try {
        const user= await User.findById("69863ac60ab62b8c4a0172aa")
          user.favoriteFoods.push("humburger")
         await  user.save()
    } catch (error) {
        console.log(error);
    }
}
//findandpush()
const findandupdate=async()=>{
    try {
        const user= await User.findOneAndUpdate({name:"Mariem"},{age:40},{new:true})
              console.log(user)
    } catch (error) {
        console.log(error);
    }
}
//findandupdate()


const findandremove=async()=>{
    try {
        const res= await User.deleteOne({_id:"69863c311a00b85982ffaa24"})
              console.log(res)
    } catch (error) {
        console.log(error);
    }
}
//findandremove()

const remove=async()=>{
    try {
        const res= await User.deleteMany({name:"Mary"})
              console.log(res)
    } catch (error) {
        console.log(error);
    }
}
//remove()
const Search=async()=>{
    try {
        const res= await User.find({favoriteFoods:"burritos"}).sort({name:1}).limit(2)
         .select({age:0}).exec()
              console.log(res)
    } catch (error) {
        console.log(error);
    }
}
//Search()

app.listen(PORT,()=>console.log("server is running"))