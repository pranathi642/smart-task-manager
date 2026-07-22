const mongoose=require('mongoose');
const schema=new mongoose.Schema({owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },title:{type:String},completed:{type:Boolean},createdAt:{type:Date}});
module.exports=mongoose.model('Task',schema);