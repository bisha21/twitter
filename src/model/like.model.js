import mongoose from "mongoose";

const likeSchema = new mongoose.Schema(
    {
        user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
        targetType: { type: String, enum: ["Tweet", "Comment"], required: true },
        targetId: { type: mongoose.Schema.Types.ObjectId, required: true }, 
    },
    { timestamps: true }
);

export default mongoose.model("Like", likeSchema);
