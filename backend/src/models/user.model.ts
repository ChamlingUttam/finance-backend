// import mongoose,{Schema,Document} from "mongoose";

// export interface IUser extends Document{
//     name:string,
//     email:string,
//     password:string,
//     createdAt:Date,
//     updatedAt:Date  

// }

// // const userSchema = new mongoose.Schema({})
// const userSchema = new Schema<IUser>({
//     name:{
//         type:String,
//         required:true,
//         trim:true,
//     },
//     email:{
//         type:String,
//         required:true,
//         unique:true,
//         trim:true,
//     },
//     password:{
//         type:String,
//         required:true,

//     }
// },{timestamps:true})

// const User = mongoose.model<IUser>("User",userSchema)

// export default User











import mongoose, { Document } from "mongoose";

export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  role: "viewer" | "analyst" | "admin";
  status: "active" | "inactive";
}

const userSchema = new mongoose.Schema<IUser>({
  name: String,
  email: { type: String, unique: true },
  password: String,
  role: { type: String, enum: ["viewer", "analyst", "admin"], default: "viewer" },
  status: { type: String, enum: ["active", "inactive"], default: "active" }
}, { timestamps: true });

// export default mongoose.model<IUser>("User", userSchema);

const User = mongoose.model<IUser>("User",userSchema)

 export default User