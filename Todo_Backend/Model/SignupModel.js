import mongoose from 'mongoose';
import bcrypt from 'bcrypt';
const { Schema } = mongoose;

const userSchema = new Schema({
    email: {type:String,required:true},
    password: {type:String,required:false},
    googleId: { type: String, unique: true, sparse: true }, 
  name: { type: String }
});

userSchema.pre('save', async function(next) {
  if(this.isModified('password')&& this.password){
try{

  this.password = await bcrypt.hash(this.password, 10);
}
catch(err){
  return next(err)
}
  }
  next();
});

const User = mongoose.model('User', userSchema);
export default User;