import { Schema, model, Document } from "mongoose";

export interface IShorten extends Document {
  key: string;
  url: string;
  createdAt: Date;
  updatedAt: Date;
}

const shortenSchema = new Schema<IShorten>(
  {
    key: { type: String, required: true, unique: true, index: true },
    url: { type: String, required: true, index: true },
  },
  { timestamps: true }
);

const Shorten = model<IShorten>("Shorten", shortenSchema);
export default Shorten;
