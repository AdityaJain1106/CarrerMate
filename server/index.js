// server/index.js
import express from 'express';
import fetch from 'node-fetch'; 
import dotenv from 'dotenv';
dotenv.config();

const app = express();
app.use(express.json());
const PORT = process.env.PORT || 8080;

app.post('/api/chat', async (req, res) => {
  const { message, eli12=false, careerId=null, userId=null } = req.body;
  if(!message || typeof message !== 'string') return res.status(400).json({error:'message required'});

  const systemPrompt = `You are CareerMate assistant. Answer career/learning questions in a friendly, concise, supportive tone. 
  If ELI12 is requested, explain using simple words, short sentences, and examples suitable for a 12-year-old.`;

  const userPrompt = `${eli12 ? '[ELI12 MODE] ' : ''}User question: ${message}
  ${careerId ? 'This relates to career: ' + careerId : ''}`;

  try {
    const openaiResp = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini', 
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt }
        ],
        temperature: 0.2,
        max_tokens: 800
      })
    });

    if(!openaiResp.ok){
      const txt = await openaiResp.text();
      return res.status(500).json({error:'OpenAI error', details: txt});
    }
    const data = await openaiResp.json();
    const assistantText = data?.choices?.[0]?.message?.content ?? 'Sorry, no answer';
    return res.json({answer: assistantText});
  } catch (err) {
    console.error(err);
    return res.status(500).json({error:err.message});
  }
});

app.listen(PORT, ()=> console.log('Server running on', PORT));
