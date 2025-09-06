import mongoose from "mongoose";

const messageSchema = new mongoose.Schema(              /// structure 
  {
    senderId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",                                     // aryan 
      required: true,
    },
    receiverId: {
      type: mongoose.Schema.Types.ObjectId,               
      ref: "User",                                            // bhavya
      required: true,
    },
    text: {                                                     ///  hellow how are yoiu
      type: String,
    },
    image: {
      type: String,                                             /// url given by cloudninary 
    },
  },
  { timestamps: true }
);

const Message = mongoose.model("Message", messageSchema);        // table 

export default Message;
