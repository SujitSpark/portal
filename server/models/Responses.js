const mongoose=require('mongoose')

const responseSchema=new mongoose.Schema(
    {
        formId:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"Forms",
            required:true
        },

        submittedBy:{
            type:mongoose.Schema.Types.ObjectId,
            ref:'User',
            required:true
        },

        response:{
            type:Map,
            of:mongoose.Schema.Types.Mixed,
            required:true
        },

    },
    {
        timestamps:true
    }
);

module.exports=mongoose.model('response', responseSchema)