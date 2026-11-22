import mongoose, { mongo } from "mongoose";

const message_Schema = new mongoose.Schema.create({
    sender: {
        type: mongoose.Types.ObjectId,
        ref : "user",
        required : true,
        index : true
    },
    text: {
        type: String,
        required: true
    },
});

const message_Model = mongoose.model("Message", message_Schema);

export default message_Model;