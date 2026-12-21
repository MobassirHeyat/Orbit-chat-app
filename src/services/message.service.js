import message_Model from "../models/message.model.js";
import conversation_Model from "../models/conversation.model.js";

// save messages to db 
export async function  saveMessage(payload){
    return await message_Model.create({
           conversationId : payload.conversationId,
           senderId : payload.senderId,
           text : payload.text,
    })
}

//creating conversation or finding one if exists from db 
// export async function getOrCreateConversation(userA, userB) {
//     let conversation = await conversation_Model.findOne({
//         participants: {
//             $all: [userA, userB],
//             $size: 2
//         }
//     });
//     if (!conversation) {
//         conversation = await conversation_Model.create({
//             participants: [userA, userB]
//         });
//     }
//     return conversation;
// }