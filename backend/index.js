const Task=require('./models/Task');
const cors=require('cors');
const dotenv=require('dotenv').config();
const mongoose=require('mongoose');
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err))
const express = require('express');
const app=express();
app.use(cors());
app.use(express.json());
//let tasks=[{"id":100,"title":"buy milk","completed":false},{"id":101,"title":"learn express","completed":true}];
app.get('/tasks',async (req,res)=>{
    const tasks= await Task.find();
    return res.json(tasks);
});
app.post('/tasks',async (req,res)=>{
    //const obj={"id":Date.now(),"title":req.body.title,"completed":false};
    //tasks.push(obj);
    let task=new Task({title:req.body.title,completed:false});
    await task.save();
    return res.json(task);
});
app.put('/tasks/:id',async (req,res)=>{
    const task=await Task.findByIdAndUpdate(req.params.id,{completed:req.body.completed},{new:true});
    return res.json(task);
}); 
app.delete('/tasks/:id',async (req,res)=>{
    const id=req.params.id;
    //tasks=tasks.filter((obj)=>{
    //    return obj.id!=id;
    //})
    await Task.findByIdAndDelete(req.params.id);
    return res.json({"message":"Deletion successful!!"});
});
app.listen(5000,()=>{
    console.log("Server is running on port 5000");
});
