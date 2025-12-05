import OpenAI from "openai";
import dotenv from "dotenv";

dotenv.config();
console.log(process.env.OPENAI_API_KEY);



const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
});

const messages = [
    { role: 'system', content: 'You are a helpful general knowledge expert.' },
    { role: 'user', content: 'Who invented the internet?' }
];


    const response = await openai.chat.completions.create({
        model: 'gpt-4.1', 
        messages:messages
    });

    console.log("Answer:", response.choices[0].message.content);


