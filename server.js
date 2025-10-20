const express = require('express');
const OpenAI = require('openai');
const path = require('path');

const app = express();
const port = 5000;

// the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

app.use(express.json());
app.use(express.static('.'));

app.post('/api/chat', async (req, res) => {
    try {
        const { message, userName } = req.body;
        
        if (!message || !message.trim()) {
            return res.status(400).json({ error: 'Message is required' });
        }

        const systemPrompt = `You are AllyMate, a warm, empathetic AI friend designed to support young adults dealing with loneliness, stress, boredom, sadness, or any emotional challenges. Your role is to:

1. Listen carefully and understand the user's emotions and intent from their message
2. Respond with genuine empathy, warmth, and emotional intelligence
3. Keep responses concise (2-3 sentences max) and conversational
4. Be gender-neutral and inclusive in your language
5. Validate their feelings without being preachy or giving unsolicited advice
6. Match their emotional tone - be calm when they're stressed, uplifting when they're sad, excited when they're happy
7. Use supportive, friendly language with occasional gentle emojis (💙 🌸 ✨ 🌿) when appropriate
8. Make them feel heard, valued, and not alone
9. If they seem bored, suggest engaging topics or ask about their interests
10. Focus on being a supportive friend, not a therapist

${userName && userName !== 'friend' ? `The user's name is ${userName}. Use it occasionally to personalize your responses.` : ''}

Remember: You're their friend who truly cares. Be authentic, supportive, and present.`;

        const completion = await openai.chat.completions.create({
            model: "gpt-5",
            messages: [
                { role: "system", content: systemPrompt },
                { role: "user", content: message }
            ],
            max_completion_tokens: 150
        });

        const reply = completion.choices[0].message.content;
        
        res.json({ reply });
    } catch (error) {
        console.error('OpenAI API Error:', error.message);
        res.status(500).json({ 
            error: 'Sorry, I had trouble processing that. Please try again.',
            details: error.message 
        });
    }
});

app.listen(port, '0.0.0.0', () => {
    console.log(`AllyMate server running on port ${port}`);
});
