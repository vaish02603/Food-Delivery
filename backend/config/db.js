import mongoose from "mongoose";

export const connectDB = async () => {
  await mongoose
    .connect(
      "mongodb+srv://gaurikanarkar:Gauri123@cluster0.gihfjg8.mongodb.net/paripurna"
    )
    .then(() => console.log("DB Connected"));
};
