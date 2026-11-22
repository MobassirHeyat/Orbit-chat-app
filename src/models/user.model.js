import mongoose from "mongoose";

const user_Schema = new mongoose.Schema.create({
    username: {
        type: String,
        required: true,
        unique: true,
        trim : true
    },
    password: {
        type: String,
        required: true,
        select: false
    }
});

const user_Model = mongoose.model("User", user_Schema);

export default user_Model;