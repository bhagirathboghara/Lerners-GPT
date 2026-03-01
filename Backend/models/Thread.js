import mongoose from 'mongoose';

// Schema for individual chat messages
const MessageSchema = new mongoose.Schema({
    role: {
        type: String,
        enum: ['user', 'assistant'], // Only allow 'user' or 'assistant'
        required: true
    },
    content: {
        type: String,
        required: true
    },
    timestamp: {
        type: Date,
        default: Date.now // Auto-set to current time
    }
});

// Schema for conversation threads (contains multiple messages)
const ThreadSchema = new mongoose.Schema({
    threadId: {
        type: String,
        required: true,
        unique: true // Ensure no duplicate thread IDs
    },
    title: {
        type: String,
        default: 'Untitled' // Default if no title provided
    },
    messages: [MessageSchema], // Array of messages
    createdAt: {
        type: Date,
        default: Date.now
    },
    updatedAt: {
        type: Date,
        default: Date.now
    }
});

// Create Thread model from schema
const Thread = mongoose.model('Thread', ThreadSchema);

export default Thread;