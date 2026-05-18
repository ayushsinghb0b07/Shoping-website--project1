import mongoose from "mongoose";

const connectDB = async () => {
    try {
        console.log('Attempting to connect to MongoDB...');
        
        mongoose.connection.on('connected', () => {
            console.log('MongoDB connected successfully');
        });

        mongoose.connection.on('error', (err) => {
            console.error('MongoDB connection error:', err);
        });

        mongoose.connection.on('disconnected', () => {
            console.log('MongoDB disconnected');
        });

        await mongoose.connect(process.env.MONGODB_URI);
        console.log('DB Connected');
        
    } catch (error) {
        console.error('Failed to connect to MongoDB:', error);
        console.log('Server will continue running without database connection...');
    }
}

export default connectDB;