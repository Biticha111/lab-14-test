const { GoogleGenAI, Type } = require('@google/genai');
const departments = require('./departments.json');
const genAI = new GoogleGenAI({})
 module.exports = (feedbackComments) => {
    const departmentsString = JSON.stringify(departments);
    const prompt = `Return a list of the most likely college departs to handle these feedback comments. 
    A list of possible departments and a description of their serves is included. only include departments that seem 
    to bea a good match, return an empty list. 
    Feedback comments: ${feedbackComments} 
    Department choices: ${departmentsString}`;
    return genAI.models.generateContent({
        model: 'gemini-3.1-flash-lite',
        contents: prompt,
        config: {
            responseMimeType: 'application/json',
            responseSchema: {
                type: Type.ARRAY,
                items: {
                    type: Type.STRING,
                }
            }
        }
    }).then(response => {
        return JSON.parse(response.text);
    });
};

//sorter('how to make appointment with advisor?').then(response => console.log(response));
