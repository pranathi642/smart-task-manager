const mongoose=require('mongoose');
const schema=new mongoose.Schema({title:{type:String},completed:{type:Boolean},createdAt:{type:Date}});
module.exports=mongoose.model('Task',schema);