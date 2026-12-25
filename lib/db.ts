import mongoose from "mongoose";
declare global { var mongooseConnection: Promise<typeof mongoose> | undefined }
export async function connectDB() { if (!process.env.MONGODB_URI) return null; global.mongooseConnection ??= mongoose.connect(process.env.MONGODB_URI); return global.mongooseConnection; }
