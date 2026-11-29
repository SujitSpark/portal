const mongoose=require('mongoose')
const constant=require('../constant')

const formsSchema=new mongoose.Schema(
{
    createdBy:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },

    eventId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Events",
    },

    image:{
        type:String,
        required:true
    },

    title:{
        type:String,
        required:true
    },

    description:{
        type:String,
        required:true
    },
    
    fields:[
      {
        type:{
            type:String,
            enum:constant.fieldType,
            required:true
        },
        label:{
            type:String,
            required:true
        },
        isRequired:{
            type:Boolean,
            default:false
        },
        options:{
            type:[String],
            default:[]  
        }
      }
    ],

    isActive:{
        type:Boolean,
        default:true
    },
   
},
{
    timestamps:true
}
);
module.exports=mongoose.model('Forms', formsSchema)