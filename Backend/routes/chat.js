import express from 'express';
import mongoose from 'mongoose';
import Thread from '../models/Thread.js';
import getOpenAiResponse from '../utils/openai.js';


const router = express.Router();

//test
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

//Getting the Threads
router.get('/threads', async (req, res) => {
    try {
        const threads = await Thread.find({}).sort({ createdAt: -1 });
        res.json(threads);
    } catch (err) {
        console.error('Error fetching threads:', err);
        res.status(500).json({ error: 'Failed to get threads' });
    }
});

//Getting the Thread by ID(messages)
router.get('/threads/:threadId', async (req, res) => {
    
    const { threadId } = req.params; 

    try {
        const thread = await Thread.findOne({ threadId });

        if (!thread) {
            return res.status(404).json({ error: 'Thread not found' });
        }

        res.json(thread.messages);
    } catch (err) {
        console.error('Error fetching thread messages:', err);
        res.status(500).json({ error: 'Failed to get thread messages' });
    }

});

//deleting the Thread
router.delete('/threads/:threadId', async (req, res) => {

    const { threadId } = req.params;

    try {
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

//the messages from frontend to backend
router.post('/chat', async (req, res) => {
    const { threadId, message, model } = req.body;

    if (!threadId || !message) {
        return res.status(400).json({ error: 'Thread ID and message are required' });
    }

    try {

        let thread = await Thread.findOne({ threadId });

        if (!thread) {
            //new thread
            thread = new Thread({ 
                threadId, 
                title: message,
                messages: [{ role: 'user', content: message }] 
            });
        }else{
            thread.messages.push({ role: 'user', content: message });
        }

        const openAiResponse = await getOpenAiResponse(thread.messages, model);

        thread.messages.push({ role: 'assistant', content: openAiResponse });

        thread.updatedAt = Date.now();

        await thread.save();
        res.json({ reply: openAiResponse });
    } catch (err) {
        console.error('Error processing chat message:', err);
        res.status(500).json({ error: 'Failed to send message' });
    }
});

export default router;