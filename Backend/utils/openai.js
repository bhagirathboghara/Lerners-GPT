import "dotenv/config";

const getOpenAiResponse = async (messages, model = 'gpt-4o-mini') => {
        const options = {
            method: "POST",
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`
            },
            body: JSON.stringify({
                model: model,
                messages: messages
            })
        }
    
        try { 
            const response = await fetch('https://api.openai.com/v1/chat/completions', options)
            const data = await response.json();
            return data.choices[0].message.content;
        } catch (err) {
            console.error('OpenAI API error:', err);
            throw err;
        }
};

export default getOpenAiResponse;