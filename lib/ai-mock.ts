// Mock AI responses for demonstration
// In production, replace with real AI SDK integration

const responses: Record<string, string[]> = {
  greeting: [
    'Hello! How can I help you today?',
    'Hi there! What would you like to know?',
    'Hey! I&apos;m here to help. What&apos;s on your mind?',
  ],
  technology: [
    'Technology is constantly evolving. The latest trends include AI, cloud computing, and quantum computing.',
    'Web development has come a long way with frameworks like React, Vue, and Angular.',
    'Cybersecurity is more important than ever in today&apos;s digital world.',
  ],
  productivity: [
    'To boost productivity, try the Pomodoro technique - work for 25 minutes, then take a 5-minute break.',
    'Time management is key to being productive. Prioritize your tasks and tackle the most important ones first.',
    'Break down large projects into smaller, manageable tasks to stay motivated.',
  ],
  learning: [
    'Continuous learning is essential in today&apos;s fast-paced world. Consider online courses on platforms like Coursera or Udemy.',
    'Reading books is a great way to expand your knowledge and improve critical thinking.',
    'Practice makes perfect - apply what you learn to real-world problems.',
  ],
  motivation: [
    'Remember, every expert was once a beginner. Keep pushing forward!',
    'Success is a journey, not a destination. Celebrate small wins along the way.',
    'You&apos;ve got this! Believe in yourself and your abilities.',
  ],
  programming: [
    'Clean code is maintainable code. Use meaningful variable names and write comments.',
    'Testing is crucial for reliable software. Write unit tests and integration tests.',
    'Version control with Git helps you track changes and collaborate with others.',
  ],
  general: [
    'That&apos;s an interesting question! Let me think about it.',
    'I understand what you&apos;re asking. Here&apos;s my take on it.',
    'Great question! This is an important topic to explore.',
  ],
};

function detectTopic(message: string): string {
  const lowerMessage = message.toLowerCase();

  if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
    return 'greeting';
  }
  if (lowerMessage.includes('tech') || lowerMessage.includes('code') || lowerMessage.includes('programming') || lowerMessage.includes('software')) {
    return 'technology';
  }
  if (lowerMessage.includes('product') || lowerMessage.includes('efficient') || lowerMessage.includes('time') || lowerMessage.includes('productivity')) {
    return 'productivity';
  }
  if (lowerMessage.includes('learn') || lowerMessage.includes('study') || lowerMessage.includes('education')) {
    return 'learning';
  }
  if (lowerMessage.includes('motiv') || lowerMessage.includes('encour') || lowerMessage.includes('inspire')) {
    return 'motivation';
  }
  if (lowerMessage.includes('program') || lowerMessage.includes('code') || lowerMessage.includes('develop')) {
    return 'programming';
  }

  return 'general';
}

export function generateMockAIResponse(message: string): string {
  const topic = detectTopic(message);
  const topicResponses = responses[topic] || responses.general;
  const randomIndex = Math.floor(Math.random() * topicResponses.length);
  
  return topicResponses[randomIndex];
}

export function getResponseTime(): number {
  // Simulate response time between 800-2000ms
  return Math.random() * 1200 + 800;
}
