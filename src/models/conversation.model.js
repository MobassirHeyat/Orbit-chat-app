import mongoose from "mongoose";

const conversationSchema = new mongoose.Schema({
    participants : [
        {
            type : mongoose.Schema.Types.ObjectId,
            ref  : "User"
        }

    ]
}, {timestamps : true});

const conversation_Model = mongoose.model("Conversation", conversationSchema);

export default conversation_Model;