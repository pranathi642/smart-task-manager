const Task=require('./models/Task');
const User=require('./models/User');
const cors=require('cors');
const dotenv=require('dotenv').config();
const mongoose=require('mongoose');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err))
const express = require('express');
const app=express();
app.use(cors());
app.use(express.json());
//let tasks=[{"id":100,"title":"buy milk","completed":false},{"id":101,"title":"learn express","completed":true}];
function verifyToken(req,res,next){
    let token=req.headers.authorization;
    if(!token){
        return res.json({"message":"Invalid authorization"});
    }
    try{
        token=token.split(" ");
        let v= jwt.verify(token[1],process.env.JWT_SECRET);
        req.user=v;
        next();
    }
    catch(err){
        console.log(err);
        return res.json({"message":"invalid login"});
    }
}
app.post('/signup', async (req, res) => {
  try{
    let v = await bcrypt.hash(req.body.password, 10);
    let user = new User({ username: req.body.username, email: req.body.email, password: v });
    await user.save();
    const { password, ...userWithoutPassword } = user._doc;
    return res.json(userWithoutPassword);
  }catch(err){
    return res.json({"message":"Email already in use"});
  }
});
app.post('/login',async (req,res)=>{
    let user=await User.findOne({email:req.body.email});
    if(user===null){
        return res.json({"message":"User doesnt exist.sign in first"});
    }
    if(await bcrypt.compare(req.body.password,user.password)){
        let token=jwt.sign({id:user._id},process.env.JWT_SECRET);
        return res.json({"message":"Login successful","token":token});
    }
    else{
        return res.json({"message":"Login failed"});
    }
});
app.get('/tasks',verifyToken,async (req,res)=>{
    const tasks= await Task.find({owner:req.user.id});
    return res.json(tasks);
});
app.post('/tasks',verifyToken,async (req,res)=>{
    //const obj={"id":Date.now(),"title":req.body.title,"completed":false};
    //tasks.push(obj);
    let task=new Task({owner:req.user.id,title:req.body.title,completed:false});
    await task.save();
    return res.json(task);
});
app.put('/tasks/:id', verifyToken, async (req, res) => {
  const task = await Task.findOneAndUpdate(
    { _id: req.params.id, owner: req.user.id },
    { completed: req.body.completed },
    { new: true }
  );
  return res.json(task);
});

app.delete('/tasks/:id', verifyToken, async (req, res) => {
  await Task.findOneAndDelete({ _id: req.params.id, owner: req.user.id });
  return res.json({ "message": "Deletion successful!!" });
});
app.listen(5000,()=>{
    console.log("Server is running on port 5000");
});
