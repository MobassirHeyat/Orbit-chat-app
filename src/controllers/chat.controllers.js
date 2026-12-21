import user_Model from "../models/user.model.js";
import message_Model from "../models/message.model.js";
import conversation_Model from "../models/conversation.model.js";

export async function getAllUsers(req, res) {
  
  try {
    const allUsers = await user_Model.find({
      _id: {
        $ne: req.user.id,
      },
    });
    return res.status(200).json({
      allUsers,
    });
  } catch (error) {
    console.log(error);
    return res.status(404).json({
      error: "Not found",
    });
  }
}

export async function getChats(req, res) {
  try {
    const allMessages = await message_Model.find({});
    return res.status(200).json({
      allMessages,
    });
  } catch (error) {
    console.log(error);
    return res.status(404).json({
      error: "Not found",
    });
  }
}
export async function getOrCreateConversation(req, res) {
  try {
    const userA = req.user?.id;
    const userB = req.body?.receiverId;
    console.log(userA, userB);
    let conversation = await conversation_Model.findOne({
      participants: {
        $all: [userA, userB],
        $size: 2,
      },
    });
    if (!conversation) {
      conversation = await conversation_Model.create({
        participants: [userA, userB],
      });
      return res.status(201).json({
        conversation,
        message: "Conversation created successfully",
      });
    }
    return res.status(200).json({
      conversation,
      message: "Conversation fetched successfully",
    });
  } catch (error) {
    console.error(error);
    return res.status(404).json({
      error: "Not found or something went wrong",
    });
  }
}
//  req.user = {
//         id : user._id,
//         username : user.username,
//     }
// export async function getConversation(req, res) {
//     try {
//         const conversation_list = await conversation_Model.find({ participants : req.user?.id });
//         return res.status(200).json({
//             conversation_list
//         })
//     } catch (error) {
//         console.error("from getconversation controller", error);
//         return res.status(404).json({
//             error : "Not found"
//         })
//     }
// }
