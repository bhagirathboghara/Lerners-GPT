// Import dependencies
import express from 'express';
import mongoose from 'mongoose';
import Thread from '../models/Thread.js';
import getOpenAiResponse from '../utils/openai.js';

// Create Express router
const router = express.Router();

// Test endpoint - creates a sample thread to verify database connection
router.post('/test', async (req, res) => {
    try {
        const thread = new Thread({
            threadId: "xyz",
            title: "Test Thread",
        });

        const response = await thread.save();
        res.send(response);
    } catch (err) {
        console.error('Error in test route:', err);
        res.status(500).json({ error: 'Failed to save thread' });
    }
});

// GET all threads - returns list of all conversation threads for sidebar display
router.get('/threads', async (req, res) => {
    try {
        // Fetch all threads and sort by creation date (newest first)
        const threads = await Thread.find({}).sort({ createdAt: -1 });
        res.json(threads);
    } catch (err) {
        console.error('Error fetching threads:', err);
        res.status(500).json({ error: 'Failed to get threads' });
    }
});

// GET specific thread by ID - returns all messages for a selected conversation
router.get('/threads/:threadId', async (req, res) => {

    const { threadId } = req.params;

    try {
        // Find thread by threadId
        const thread = await Thread.findOne({ threadId });

        // Return 404 if thread doesn't exist
        if (!thread) {
            return res.status(404).json({ error: 'Thread not found' });
        }

        // Return only the messages array
        res.json(thread.messages);
    } catch (err) {
        console.error('Error fetching thread messages:', err);
        res.status(500).json({ error: 'Failed to get thread messages' });
    }

});

// DELETE thread - removes a conversation thread from database
router.delete('/threads/:threadId', async (req, res) => {

    const { threadId } = req.params;

    try {
        // Find and delete thread in one operation
        const deletedThread = await Thread.findOneAndDelete({ threadId });
        if (!deletedThread) {
            return res.status(404).json({ error: 'Thread not found' });
        }
        res.status(200).json({ message: 'Successfully deleted' });
    } catch (err) {
        console.error('Error deleting thread:', err);
        res.status(500).json({ error: 'Failed to delete thread' });
    }

});

// POST chat message - main endpoint for sending/receiving chat messages
router.post('/chat', async (req, res) => {
<<<<<<< HEAD
=======
    // Extract threadId, message, and model from request body
>>>>>>> Phase 2: Full-stack enhancements with tests and UI improvements
    const { threadId, message, model } = req.body;

    // Validate required fields
    if (!threadId || !message) {
        return res.status(400).json({ error: 'Thread ID and message are required' });
    }

    try {

        // Check if thread exists in database
        let thread = await Thread.findOne({ threadId });

        if (!thread) {
            // Create new thread if doesn't exist (first message in conversation)
            thread = new Thread({
                threadId,
                title: message, // Use first message as thread title
                messages: [{ role: 'user', content: message }]
            });
        } else {
            // Add user message to existing thread
            thread.messages.push({ role: 'user', content: message });
        }

<<<<<<< HEAD
=======
        // Send conversation history to OpenAI and get AI response
>>>>>>> Phase 2: Full-stack enhancements with tests and UI improvements
        const openAiResponse = await getOpenAiResponse(thread.messages, model);

        // Add AI response to thread messages
        thread.messages.push({ role: 'assistant', content: openAiResponse });

        // Update last modified timestamp
        thread.updatedAt = Date.now();

        // Save updated thread to database
        await thread.save();

        // Return AI response to frontend
        res.json({ reply: openAiResponse });
    } catch (err) {
        console.error('Error processing chat message:', err);
        res.status(500).json({ error: 'Failed to send message' });
    }
});

export default router;