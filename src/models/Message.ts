import { Schema, model, models } from "mongoose";

const MessageSchema = new Schema(
  {
    name: { type: String, required: true, maxlength: 100 },
    email: { type: String, required: true, maxlength: 200 },
    subject: { type: String, maxlength: 200 },
    message: { type: String, required: true, maxlength: 5000 },
  },
  { timestamps: true }
);

export default models.Message || model("Message", MessageSchema);
