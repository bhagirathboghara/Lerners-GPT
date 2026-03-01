// Load environment variables for API key
import "dotenv/config";

<<<<<<< HEAD
const getOpenAiResponse = async (messages, model = 'gpt-4o-mini') => {
=======
// Function to get AI response from OpenAI API
// Parameters: messages array (conversation history), model name (default: gpt-4o-mini)
// Returns: AI-generated response text
const getOpenAiResponse = async (messages, model = 'gpt-4o-mini') => {
        // Configure API request with headers and body
>>>>>>> Phase 2: Full-stack enhancements with tests and UI improvements
    const options = {
        method: "POST",
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${process.env.OPENAI_API_KEY}` // API key from .env
        },
        body: JSON.stringify({
<<<<<<< HEAD
            model: model,
            messages: messages
=======
                model: model,        // AI model to use
                messages: messages   // Conversation history
>>>>>>> Phase 2: Full-stack enhancements with tests and UI improvements
        })
    }

    try {
        // Send request to OpenAI Chat Completions API
        const response = await fetch('https://api.openai.com/v1/chat/completions', options)
        const data = await response.json();
        // Extract and return the AI's message content
        return data.choices[0].message.content;
    } catch (err) {
        console.error('OpenAI API error:', err);
        throw err;
    }
};

export default getOpenAiResponse;