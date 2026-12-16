import mongoose from "mongoose";

const blackListedTokenSchema = new mongoose.Schema(
  {
    token: {
      type: String,
      required: [true, "token is required"],
    }
  },
  {
    timestamps: true,
  },
);

const blackListTokenModel = mongoose.model(
  "blackListedToken",
  blackListedTokenSchema,
);
export default blackListTokenModel;
