import mongoose,{Document} from "mongoose";

export interface IRecord extends Document{
    amount:number,
    type: "income" | "expense",
    category : string,
    date : Date,
    note? :string
    user: mongoose.Types.ObjectId
}

const recordSchema = new mongoose.Schema<IRecord>({
    amount:{
        type:Number,
        min:[0,"amount can not be negative"],
        required:true
    },
    type:{
        type:String,
        enum:["income","expense"],
        required:true

    },
    category:{
        type:String,
        required:true
    },
    date:{
        type:Date,
    },
    note:{
        type:String,
        default:""
    },
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    }

},{timestamps:true})

const Record = mongoose.model<IRecord>("Record",recordSchema)

export default Record