import mongoose from "mongoose";

const tweetSchema = new mongoose.Schema(
    {
        author: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
        content: { type: String, required: true },
        media: [{ type: String }],
    },
    { timestamps: true }
);

export default mongoose.model("Tweet", tweetSchema);
