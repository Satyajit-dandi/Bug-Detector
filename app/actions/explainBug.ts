'use server';

import React from 'react'

const explainBug = async(input:string) => {
    const response = await fetch("https://openrouter.ai/api/v1/chat/completions",{
        method:"POST",
        headers:{
            "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`,
            "Content-Type": "application/json",
        },
        body:JSON.stringify({
            model: process.env.OPENROUTER_MODEL,
            max_tokens: 500,
            messages: [
                {
                    role: "system",
                    content: "You are a senior frontend engineer."
                },
                {
                    role:'user',
                    content: input.slice(0, 3000)
                }
            ]  
        })
    })
    const data = await response.json();
    return data.choices[0].message.content;
}

export default explainBug
