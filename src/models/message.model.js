import mongoose from "mongoose";

const message_Schema = mongoose.Schema.create({
  conversationId : {
    type : mongoose.Schema.Types.ObjectId,
    ref : "Conversation", 
    required : true
  },
  senderId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  text: {
    type: String,
    required: true,
    trim : true,
    maxlength : 2000
  },
  read : {
    type : Boolean,
    default : false
  }

}, { timestamps : true });

message_Schema.index({senderId : 1 , receiverId : 1 , createdAt : -1 });

const message_Model = mongoose.model("Message", message_Schema);

export default message_Model;
