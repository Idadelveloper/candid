import { NextResponse } from 'next/server';
import OpenAI from 'openai';

// Initialize OpenAI client
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function GET() {
  try {
    // Mock user data - in a real app, this would come from the authenticated user's profile
    const userProfile = {
      skills: ['JavaScript', 'React', 'Node.js'],
      experience: '2 years',
      education: 'Computer Science Degree',
      applications: 50,
      interviews: 10,
      successRate: '20%',
    };

    // Generate feedback using OpenAI
    const completion = await openai.chat.completions.create({
      model: "gpt-4",
      messages: [
        {
          role: "system",
          content: "You are a career advisor specializing in helping job seekers improve their profiles and portfolios. Provide concise, actionable feedback."
        },
        {
          role: "user",
          content: `Based on the following profile, provide 3-4 specific suggestions to improve job application success:
          
          Skills: ${userProfile.skills.join(', ')}
          Experience: ${userProfile.experience}
          Education: ${userProfile.education}
          Applications sent: ${userProfile.applications}
          Interviews received: ${userProfile.interviews}
          Success rate: ${userProfile.successRate}
          
          Keep your response under 300 words and focus on actionable advice.`
        }
      ],
      max_tokens: 500,
    });

    // Extract the feedback from the response
    const feedback = completion.choices[0].message.content;

    // Return the feedback
    return NextResponse.json({ feedback });
  } catch (error) {
    console.error('Error generating AI feedback:', error);
    
    // Fallback feedback in case of API errors
    const fallbackFeedback = [
      "Consider adding more specific technical skills to your profile that match the job descriptions you're targeting.",
      "Your application to interview ratio suggests your resume might need optimization. Try tailoring it more specifically to each job.",
      "Adding portfolio projects that demonstrate your skills could significantly improve your chances of getting interviews.",
      "Consider reaching out to recruiters directly after applying to increase visibility of your applications."
    ];
    
    return NextResponse.json({ 
      feedback: fallbackFeedback.join('\n\n'),
      isFallback: true 
    });
  }
}