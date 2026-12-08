import mongoose from "mongoose";

const Userschema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "name is required"],
  },
  email: {
    type: String,
    required: [true, "Email is required"],
    unique: [true, "Email is already taken"],
  },
  picture: {
    type: String,
    required: false,
  },
});
const User = mongoose.model("users", Userschema);

export default User;
