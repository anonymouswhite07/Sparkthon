import React, { useState, useEffect } from 'react';
import {
  Calendar,
  Clock,
  BookOpen,
  MessageSquare,
  Download,
  Send,
  Mic,
  Bell,
  ChevronRight,
  GraduationCap
} from 'lucide-react';

// Mock useAuth hook - replace with your actual auth implementation
const useAuth = () => {
  return {
    user: { name: 'John Doe', id: '123' }
  };
};

const TimetableGrid = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [timetable, setTimetable] = useState([]);
  const [todaySchedule, setTodaySchedule] = useState([]);
  const [nextClass, setNextClass] = useState(null);
  const [chatMessages, setChatMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [stats, setStats] = useState({
    totalSubjects: 0,
    todayClasses: 0,
    weeklyHours: 0,
    nextClass: null
  });

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const timeSlots = [
    '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', 
    '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM'
  ];

  useEffect(() => {
    fetchStudentData();
    // Initialize with welcome message
    setChatMessages([
      {
        id: 1,
        type: 'bot',
        message: "Hello! I'm your AI timetable assistant. You can ask me things like 'When is my next class?' or 'What's my schedule for today?'",
        timestamp: new Date()
      }
    ]);
  }, []);

  const fetchStudentData = async () => {
    try {
      setLoading(true);
      
      // Mock timetable data - replace with actual API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const mockTimetable = [
        { day: 'Monday', time: '9:00 AM', subject: 'Mathematics', teacher: 'Dr. Smith', room: 'Room 101' },
        { day: 'Monday', time: '10:00 AM', subject: 'English', teacher: 'Ms. Johnson', room: 'Room 102' },
        { day: 'Monday', time: '11:00 AM', subject: 'Physics', teacher: 'Prof. Brown', room: 'Lab A' },
        { day: 'Tuesday', time: '9:00 AM', subject: 'Chemistry', teacher: 'Dr. Davis', room: 'Lab B' },
        { day: 'Tuesday', time: '10:00 AM', subject: 'History', teacher: 'Mr. Wilson', room: 'Room 205' },
        { day: 'Wednesday', time: '9:00 AM', subject: 'Mathematics', teacher: 'Dr. Smith', room: 'Room 101' },
        { day: 'Wednesday', time: '10:00 AM', subject: 'Biology', teacher: 'Ms. Taylor', room: 'Lab C' },
        { day: 'Thursday', time: '9:00 AM', subject: 'English', teacher: 'Ms. Johnson', room: 'Room 102' },
        { day: 'Thursday', time: '10:00 AM', subject: 'Physics', teacher: 'Prof. Brown', room: 'Lab A' },
        { day: 'Friday', time: '9:00 AM', subject: 'Mathematics', teacher: 'Dr. Smith', room: 'Room 101' },
        { day: 'Friday', time: '10:00 AM', subject: 'Art', teacher: 'Ms. Garcia', room: 'Art Studio' }
      ];
      
      setTimetable(mockTimetable);
      const todayClasses = getTodaySchedule(mockTimetable);
      setTodaySchedule(todayClasses);
      const nextClassInfo = getNextClass(todayClasses);
      setNextClass(nextClassInfo);
      calculateStats(mockTimetable, todayClasses, nextClassInfo);

    } catch (error) {
      console.error('Error fetching student data:', error);
      // Don't redirect on error, just show error state
    } finally {
      setLoading(false);
    }
  };

  const getTodaySchedule = (timetableData) => {
    const today = new Date().toLocaleDateString('en-US', { weekday: 'long' });
    return timetableData
      .filter(item => item.day === today)
      .sort((a, b) => timeSlots.indexOf(a.time) - timeSlots.indexOf(b.time));
  };

  const getNextClass = (todayClasses) => {
    const now = new Date();
    const currentTime = now.getHours() * 100 + now.getMinutes();
    
    for (const classItem of todayClasses) {
      const classTime = convertTimeToMinutes(classItem.time);
      if (classTime > currentTime) {
        return classItem;
      }
    }
    return null;
  };

  const convertTimeToMinutes = (timeString) => {
    const [time, period] = timeString.split(' ');
    let [hours, minutes] = time.split(':').map(Number);
    
    if (period === 'PM' && hours !== 12) {
      hours += 12;
    } else if (period === 'AM' && hours === 12) {
      hours = 0;
    }
    
    return hours * 100 + (minutes || 0);
  };

  // Fixed: Added nextClassInfo parameter to fix scope issue
  const calculateStats = (timetableData, todayClasses, nextClassInfo) => {
    const subjects = [...new Set(timetableData.map(item => item.subject))];
    
    setStats({
      totalSubjects: subjects.length,
      todayClasses: todayClasses.length,
      weeklyHours: timetableData.length,
      nextClass: nextClassInfo
    });
  };

  const exportTimetable = async (format) => {
    try {
      // Mock export - in real app, make API call
      console.log(`Exporting timetable as ${format}`);
      alert(`Timetable exported as ${format.toUpperCase()}`);
    } catch (error) {
      console.error('Export error:', error);
    }
  };

  const handleSendMessage = async () => {
    if (!newMessage.trim()) return;

    const userMessage = {
      id: Date.now(),
      type: 'user',
      message: newMessage,
      timestamp: new Date()
    };

    setChatMessages(prev => [...prev, userMessage]);
    setNewMessage('');

    // Process the message and get AI response
    const botResponse = await processAIQuery(newMessage);
    
    setTimeout(() => {
      setChatMessages(prev => [...prev, {
        id: Date.now() + 1,
        type: 'bot',
        message: botResponse,
        timestamp: new Date()
      }]);
    }, 1000);
  };

  // Fixed: Added missing extractSubjectFromQuery function
  const extractSubjectFromQuery = (query) => {
    const subjects = ['mathematics', 'math', 'english', 'physics', 'chemistry', 'history', 'biology', 'art'];
    
    for (const subject of subjects) {
      if (query.includes(subject)) {
        return subject;
      }
    }
    return null;
  };

  const processAIQuery = async (query) => {
    const lowerQuery = query.toLowerCase();

    // Simple AI responses based on keywords
    if (lowerQuery.includes('next class')) {
      if (nextClass) {
        return `Your next class is ${nextClass.subject} in ${nextClass.room} at ${nextClass.time}.`;
      } else {
        return "You don't have any more classes today!";
      }
    }

    if (lowerQuery.includes('today') || lowerQuery.includes('schedule')) {
      if (todaySchedule.length > 0) {
        const scheduleText = todaySchedule.map(item => 
          `${item.time}: ${item.subject} in ${item.room}`
        ).join('\n');
        return `Here's your schedule for today:\n${scheduleText}`;
      } else {
        return "You don't have any classes scheduled for today.";
      }
    }

    if (lowerQuery.includes('tomorrow')) {
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      const tomorrowDay = tomorrow.toLocaleDateString('en-US', { weekday: 'long' });
      const tomorrowClasses = timetable.filter(item => item.day === tomorrowDay);
      
      if (tomorrowClasses.length > 0) {
        const scheduleText = tomorrowClasses.map(item => 
          `${item.time}: ${item.subject} in ${item.room}`
        ).join('\n');
        return `Here's your schedule for tomorrow (${tomorrowDay}):\n${scheduleText}`;
      } else {
        return `You don't have any classes tomorrow (${tomorrowDay}).`;
      }
    }

    if (lowerQuery.includes('room') && lowerQuery.includes('where')) {
      const subject = extractSubjectFromQuery(lowerQuery);
      if (subject) {
        const classInfo = timetable.find(item => 
          item.subject.toLowerCase().includes(subject.toLowerCase())
        );
        if (classInfo) {
          return `${classInfo.subject} classes are held in ${classInfo.room}.`;
        }
      }
      return "Please specify which subject you're asking about.";
    }

    // Default response
    return "I can help you with your timetable! Try asking me:\n• When is my next class?\n• What's my schedule for today?\n• What's my schedule for tomorrow?\n• Where is my [subject] class?";
  };

  // Added missing return statement with timetable grid layout
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  const renderTimetableGrid = () => {
    return (
      <div className="overflow-x-auto">
        <table className="w-full border-collapse border border-gray-300">
          <thead>
            <tr className="bg-gray-100">
              <th className="border border-gray-300 p-3 text-left font-semibold">Time</th>
              {days.map(day => (
                <th key={day} className="border border-gray-300 p-3 text-left font-semibold min-w-32">
                  {day}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {timeSlots.map(timeSlot => (
              <tr key={timeSlot}>
                <td className="border border-gray-300 p-3 font-medium bg-gray-50">
                  {timeSlot}
                </td>
                {days.map(day => {
                  const classForSlot = timetable.find(
                    item => item.day === day && item.time === timeSlot
                  );
                  return (
                    <td key={`${day}-${timeSlot}`} className="border border-gray-300 p-2 h-20">
                      {classForSlot ? (
                        <div className="bg-blue-100 p-2 rounded border-l-4 border-blue-500 h-full">
                          <div className="font-semibold text-sm text-blue-800">
                            {classForSlot.subject}
                          </div>
                          <div className="text-xs text-blue-600 mt-1">
                            {classForSlot.teacher}
                          </div>
                          <div className="text-xs text-blue-600">
                            {classForSlot.room}
                          </div>
                        </div>
                      ) : (
                        <div className="h-full"></div>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Timetable Grid</h1>
            <p className="text-gray-600">Welcome back, {user?.name || 'Student'}!</p>
          </div>
          
          {/* Export Buttons */}
          <div className="flex space-x-2">
            <button
              onClick={() => exportTimetable('pdf')}
              className="flex items-center px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors"
            >
              <Download className="h-4 w-4 mr-2" />
              Export PDF
            </button>
            <button
              onClick={() => exportTimetable('excel')}
              className="flex items-center px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
            >
              <Download className="h-4 w-4 mr-2" />
              Export Excel
            </button>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white p-4 rounded-lg shadow border-l-4 border-blue-500">
            <div className="flex items-center">
              <BookOpen className="h-6 w-6 text-blue-600 mr-3" />
              <div>
                <p className="text-sm text-gray-600">Total Subjects</p>
                <p className="text-xl font-bold text-gray-900">{stats.totalSubjects}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white p-4 rounded-lg shadow border-l-4 border-green-500">
            <div className="flex items-center">
              <Calendar className="h-6 w-6 text-green-600 mr-3" />
              <div>
                <p className="text-sm text-gray-600">Today's Classes</p>
                <p className="text-xl font-bold text-gray-900">{stats.todayClasses}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white p-4 rounded-lg shadow border-l-4 border-purple-500">
            <div className="flex items-center">
              <Clock className="h-6 w-6 text-purple-600 mr-3" />
              <div>
                <p className="text-sm text-gray-600">Weekly Hours</p>
                <p className="text-xl font-bold text-gray-900">{stats.weeklyHours}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white p-4 rounded-lg shadow border-l-4 border-orange-500">
            <div className="flex items-center">
              <Bell className="h-6 w-6 text-orange-600 mr-3" />
              <div>
                <p className="text-sm text-gray-600">Next Class</p>
                <p className="text-lg font-bold text-gray-900">
                  {nextClass ? nextClass.subject : 'None'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Timetable Grid */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <div className="mb-4">
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Weekly Timetable</h2>
            <p className="text-gray-600">Your complete class schedule for the week</p>
          </div>
          {renderTimetableGrid()}
        </div>

        {/* AI Chat Section */}
        <div className="bg-white rounded-lg shadow-lg">
          <div className="p-4 border-b border-gray-200 flex items-center justify-between">
            <div className="flex items-center">
              <MessageSquare className="h-5 w-5 text-blue-600 mr-2" />
              <h3 className="text-lg font-semibold text-gray-900">AI Timetable Assistant</h3>
            </div>
            <button
              onClick={() => setIsChatOpen(!isChatOpen)}
              className="text-gray-500 hover:text-gray-700"
            >
              <ChevronRight className={`h-5 w-5 transform transition-transform ${isChatOpen ? 'rotate-90' : ''}`} />
            </button>
          </div>
          
          {(isChatOpen || true) && (
            <div className="p-4">
              <div className="h-48 overflow-y-auto mb-4 border border-gray-200 rounded-lg p-3 bg-gray-50">
                {chatMessages.map((message) => (
                  <div key={message.id} className={`mb-3 ${message.type === 'user' ? 'text-right' : 'text-left'}`}>
                    <div className={`inline-block p-2 rounded-lg max-w-xs text-sm ${
                      message.type === 'user' 
                        ? 'bg-blue-600 text-white rounded-br-none' 
                        : 'bg-white text-gray-900 shadow border rounded-bl-none'
                    }`}>
                      <p className="whitespace-pre-line">{message.message}</p>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="flex items-center space-x-2">
                <input
                  type="text"
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Ask about your timetable..."
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <button
                  onClick={() => setIsListening(!isListening)}
                  className={`p-2 rounded-md transition-colors ${
                    isListening ? 'bg-red-100 text-red-600' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  <Mic className="h-4 w-4" />
                </button>
                <button
                  onClick={handleSendMessage}
                  disabled={!newMessage.trim()}
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <Send className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TimetableGrid;