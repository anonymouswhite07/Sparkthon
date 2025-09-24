import React, { useContext } from 'react';
import { ChatbotContext } from './ChatbotContext';
import { Send, Mic, MicOff, Bot, User } from 'lucide-react';

const Chatbot = () => {
  const {
    messages, setMessages,
    inputValue, setInputValue,
    isListening, setIsListening,
    isTyping, setIsTyping,
    messagesEndRef, recognitionRef
  } = useContext(ChatbotContext);

  const generateBotResponse = (userMessage) => {
    const message = userMessage.toLowerCase();
    const currentTime = new Date();
    const currentDay = currentTime.toLocaleDateString('en-US', { weekday: 'long' });

    const sampleTimetable = [
      { subject: 'Mathematics', time: '09:00', day: 'Monday', room: 'Room 101', teacher: 'Dr. Smith' },
      { subject: 'Physics', time: '10:30', day: 'Monday', room: 'Lab 201', teacher: 'Prof. Johnson' },
      { subject: 'Chemistry', time: '14:00', day: 'Tuesday', room: 'Lab 301', teacher: 'Dr. Brown' },
      { subject: 'English', time: '11:00', day: 'Wednesday', room: 'Room 105', teacher: 'Ms. Davis' }
    ];

    if (message.includes('next class') || message.includes('upcoming')) {
      return `🕐 Your next class is **${sampleTimetable[0].subject}** at ${sampleTimetable[0].time} in ${sampleTimetable[0].room} with ${sampleTimetable[0].teacher}.`;
    }
    if (message.includes('today') || message.includes('schedule')) {
      return `📅 Today is ${currentDay}. You have 2 classes:\n• Mathematics at 09:00 (Room 101)\n• Physics at 10:30 (Lab 201)`;
    }
    if (message.includes('tomorrow')) {
      return `📅 Tomorrow you have Chemistry at 14:00 in Lab 301 with Dr. Brown.`;
    }
    if (message.includes('teacher') || message.includes('instructor')) {
      return `👨‍🏫 Your teachers this week:\n• Dr. Smith (Mathematics)\n• Prof. Johnson (Physics)\n• Dr. Brown (Chemistry)\n• Ms. Davis (English)`;
    }
    if (message.includes('room') || message.includes('location')) {
      return `📍 Your class locations:\n• Room 101 - Mathematics\n• Lab 201 - Physics\n• Lab 301 - Chemistry\n• Room 105 - English`;
    }
    if (message.includes('free time') || message.includes('break')) {
      return `⏰ You have free periods:\n• Today: 12:00-14:00\n• Tomorrow: 09:00-14:00\n• Wednesday: 09:00-11:00`;
    }
    if (message.includes('help') || message.includes('commands')) {
      return `🤖 I can help you with:\n• "What's my next class?"\n• "Show today's schedule"\n• "Who teaches Mathematics?"\n• "Where is my Physics class?"\n• "When do I have free time?"`;
    }

    return `🤔 I understand you're asking about "${userMessage}". Could you be more specific? Try asking about your next class, today's schedule, or say "help" for more options.`;
  };

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    const userMessage = {
      id: Date.now(),
      type: 'user',
      content: inputValue,
      timestamp: new Date()
    };
    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    setTimeout(() => {
      const botResponse = {
        id: Date.now() + 1,
        type: 'bot',
        content: generateBotResponse(inputValue),
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1000);
  };

  const handleVoiceInput = () => {
    if (!recognitionRef.current) return;

    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    } else {
      recognitionRef.current.start();
      setIsListening(true);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') handleSendMessage();
  };

  const quickQuestions = [
    "What's my next class?",
    "Show today's schedule",
    "When do I have free time?",
    "Where is my Math class?"
  ];

  return (
    <div className="flex flex-col h-96 bg-white rounded-lg shadow-xl border border-gray-200">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4 rounded-t-lg">
        <div className="flex items-center gap-3">
          <div className="relative">
            <Bot className="w-8 h-8" />
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full border-2 border-white"></div>
          </div>
          <div>
            <h3 className="font-semibold text-lg">Timetable Assistant</h3>
            <p className="text-blue-100 text-sm">Ask me about your schedule!</p>
          </div>
        </div>
      </div>

      {/* Quick Questions */}
      <div className="p-3 bg-gray-50 border-b">
        <div className="flex gap-2 overflow-x-auto pb-1">
          {quickQuestions.map((question, index) => (
            <button
              key={index}
              onClick={() => setInputValue(question)}
              className="text-xs bg-blue-100 text-blue-700 px-3 py-1 rounded-full whitespace-nowrap hover:bg-blue-200 transition-colors"
            >
              {question}
            </button>
          ))}
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map(msg => (
          <div key={msg.id} className={`flex items-start gap-3 ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
            {msg.type === 'bot' && (
              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                <Bot className="w-4 h-4 text-white" />
              </div>
            )}
            <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${msg.type === 'user' ? 'bg-blue-600 text-white rounded-br-none' : 'bg-gray-100 text-gray-800 rounded-bl-none'}`}>
              <div className="whitespace-pre-line">{msg.content}</div>
              <div className={`text-xs mt-1 ${msg.type === 'user' ? 'text-blue-100' : 'text-gray-500'}`}>
                {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </div>
            </div>
            {msg.type === 'user' && (
              <div className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center">
                <User className="w-4 h-4 text-white" />
              </div>
            )}
          </div>
        ))}

        {isTyping && (
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
              <Bot className="w-4 h-4 text-white" />
            </div>
            <div className="bg-gray-100 px-4 py-2 rounded-lg rounded-bl-none">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 border-t bg-gray-50 rounded-b-lg">
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ask about your timetable..."
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <button
            onClick={handleVoiceInput}
            className={`p-2 rounded-lg transition-colors ${isListening ? 'bg-red-500 text-white hover:bg-red-600' : 'bg-gray-200 text-gray-600 hover:bg-gray-300'}`}
            title={isListening ? 'Stop listening' : 'Voice input'}
          >
            {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
          </button>
          <button
            onClick={handleSendMessage}
            disabled={!inputValue.trim()}
            className="bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
            title="Send message"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Chatbot;
