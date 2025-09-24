import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  BookOpen, 
  Clock, 
  Calendar, 
  Download,
  RefreshCw,
  MessageSquare,
  Mic,
  MicOff,
  Send,
  User,
  MapPin,
  Bell,
  ChevronRight,
  GraduationCap
} from 'lucide-react';

const StudentDashboard = () => {
  const { user, authenticatedRequest } = useAuth();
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
      
      // Fetch student's timetable
      const timetableResponse = await authenticatedRequest('/student/timetable');
      if (timetableResponse.ok) {
        const timetableData = await timetableResponse.json();
        setTimetable(timetableData.timetable || []);
        const todayClasses = getTodaySchedule(timetableData.timetable || []);
        setTodaySchedule(todayClasses);
        setNextClass(getNextClass(todayClasses));
      }

      calculateStats();

    } catch (error) {
      console.error('Error fetching student data:', error);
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
    
    return hours * 100 + minutes;
  };

  const calculateStats = () => {
    const subjects = [...new Set(timetable.map(item => item.subject))];
    const todayClasses = todaySchedule.length;
    const weeklyHours = timetable.length;

    setStats({
      totalSubjects: subjects.length,
      todayClasses,
      weeklyHours,
      nextClass
    });
  };

  const exportTimetable = async (format) => {
    try {
      const response = await authenticatedRequest(`/student/export-timetable?format=${format}`);
      if (response.ok) {
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.style.display = 'none';
        a.href = url;
        a.download = `my_timetable.${format}`;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
      }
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

  const extractSubjectFromQuery = (query) => {
    const commonSubjects = ['math', 'english', 'science', 'history', 'physics', 'chemistry', 'biology'];
    return commonSubjects.find(subject => query.includes(subject));
  };

  const startVoiceRecognition = () => {
    if (!('webkitSpeechRecognition' in window)) {
      alert('Voice recognition not supported in this browser');
      return;
    }

    const recognition = new window.webkitSpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-US';

    setIsListening(true);

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setNewMessage(transcript);
      setIsListening(false);
    };

    recognition.onerror = () => {
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.start();
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="mb-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Welcome back, {user?.name}!
              </h1>
              <p className="mt-2 text-gray-600">
                Student Dashboard - {new Date().toLocaleDateString('en-US', { 
                  weekday: 'long', 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </p>
            </div>
            <div className="flex space-x-3">
              <button
                onClick={() => exportTimetable('pdf')}
                className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
              >
                <Download className="h-4 w-4 mr-2" />
                Export PDF
              </button>
              <button
                onClick={() => exportTimetable('excel')}
                className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
              >
                <Download className="h-4 w-4 mr-2" />
                Export Excel
              </button>
              <button
                onClick={fetchStudentData}
                className="inline-flex items-center px-4 py-2 bg-blue-600 border border-transparent rounded-md shadow-sm text-sm font-medium text-white hover:bg-blue-700"
              >
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </button>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white overflow-hidden shadow rounded-lg">
            <div className="p-5">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <BookOpen className="h-6 w-6 text-blue-600" />
                </div>
                <div className="ml-5 w-0 flex-1">
                  <dl>
                    <dt className="text-sm font-medium text-gray-500 truncate">
                      Total Subjects
                    </dt>
                    <dd className="text-lg font-medium text-gray-900">
                      {stats.totalSubjects}
                    </dd>
                  </dl>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white overflow-hidden shadow rounded-lg">
            <div className="p-5">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <Clock className="h-6 w-6 text-green-600" />
                </div>
                <div className="ml-5 w-0 flex-1">
                  <dl>
                    <dt className="text-sm font-medium text-gray-500 truncate">
                      Today's Classes
                    </dt>
                    <dd className="text-lg font-medium text-gray-900">
                      {stats.todayClasses}
                    </dd>
                  </dl>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white overflow-hidden shadow rounded-lg">
            <div className="p-5">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <Calendar className="h-6 w-6 text-purple-600" />
                </div>
                <div className="ml-5 w-0 flex-1">
                  <dl>
                    <dt className="text-sm font-medium text-gray-500 truncate">
                      Weekly Hours
                    </dt>
                    <dd className="text-lg font-medium text-gray-900">
                      {stats.weeklyHours}
                    </dd>
                  </dl>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white overflow-hidden shadow rounded-lg">
            <div className="p-5">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <GraduationCap className="h-6 w-6 text-orange-600" />
                </div>
                <div className="ml-5 w-0 flex-1">
                  <dl>
                    <dt className="text-sm font-medium text-gray-500 truncate">
                      Class
                    </dt>
                    <dd className="text-lg font-medium text-gray-900">
                      {user?.class || 'Not Assigned'}
                    </dd>
                  </dl>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Next Class Alert */}
            {nextClass && (
              <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg shadow-lg p-6 text-white">
                <div className="flex items-center">
                  <Bell className="h-8 w-8 mr-4" />
                  <div>
                    <h3 className="text-lg font-medium">Next Class</h3>
                    <p className="text-blue-100">
                      {nextClass.subject} in {nextClass.room} at {nextClass.time}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Today's Schedule */}
            <div className="bg-white shadow rounded-lg">
              <div className="px-6 py-4 border-b border-gray-200">
                <h3 className="text-lg font-medium text-gray-900">Today's Schedule</h3>
              </div>
              <div className="p-6">
                {todaySchedule.length > 0 ? (
                  <div className="space-y-4">
                    {todaySchedule.map((class_, index) => (
                      <div key={index} className="flex items-center p-4 bg-gray-50 rounded-lg">
                        <div className="flex-shrink-0">
                          <Clock className="h-8 w-8 text-blue-600" />
                        </div>
                        <div className="ml-4 flex-1">
                          <div className="flex items-center justify-between">
                            <div>
                              <h4 className="text-sm font-medium text-gray-900">
                                {class_.subject}
                              </h4>
                              <p className="text-sm text-gray-500">
                                {class_.teacher} - {class_.time}
                              </p>
                            </div>
                            <div className="text-right">
                              <p className="text-sm font-medium text-gray-900">
                                <MapPin className="h-4 w-4 inline mr-1" />
                                {class_.room}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-500">No classes scheduled for today</p>
                  </div>
                )}
              </div>
            </div>

            {/* Weekly Timetable */}
            <div className="bg-white shadow rounded-lg">
              <div className="px-6 py-4 border-b border-gray-200">
                <h3 className="text-lg font-medium text-gray-900">Weekly Timetable</h3>
              </div>
              <div className="p-6 overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Time
                      </th>
                      {days.map(day => (
                        <th key={day} className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          {day}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {timeSlots.map(time => (
                      <tr key={time}>
                        <td className="px-3 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          {time}
                        </td>
                        {days.map(day => {
                          const classInfo = timetable.find(
                            item => item.day === day && item.time === time
                          );
                          return (
                            <td key={`${day}-${time}`} className="px-3 py-4 whitespace-nowrap text-sm text-gray-500">
                              {classInfo ? (
                                <div className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs">
                                  <div className="font-medium">{classInfo.subject}</div>
                                  <div>{classInfo.room}</div>
                                  <div className="text-blue-600">{classInfo.teacher}</div>
                                </div>
                              ) : (
                                <div className="text-gray-300">-</div>
                              )}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* AI Chatbot Sidebar */}
          <div>
            <div className="bg-white shadow rounded-lg">
              <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
                <h3 className="text-lg font-medium text-gray-900 flex items-center">
                  <MessageSquare className="h-5 w-5 mr-2" />
                  AI Assistant
                </h3>
                <button
                  onClick={() => setIsChatOpen(!isChatOpen)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  {isChatOpen ? <ChevronRight className="h-5 w-5 transform rotate-90" /> : <ChevronRight className="h-5 w-5" />}
                </button>
              </div>
              
              {isChatOpen && (
                <div className="p-6">
                  {/* Chat Messages */}
                  <div className="h-64 overflow-y-auto mb-4 space-y-4">
                    {chatMessages.map((msg) => (
                      <div key={msg.id} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-xs px-3 py-2 rounded-lg text-sm ${
                          msg.type === 'user' 
                            ? 'bg-blue-600 text-white' 
                            : 'bg-gray-100 text-gray-900'
                        }`}>
                          {msg.type === 'bot' && (
                            <div className="flex items-center mb-1">
                              <User className="h-3 w-3 mr-1" />
                              <span className="text-xs font-medium">AI Assistant</span>
                            </div>
                          )}
                          <p className="whitespace-pre-wrap">{msg.message}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Chat Input */}
                  <div className="flex space-x-2">
                    <input
                      type="text"
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                      placeholder="Ask about your timetable..."
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <button
                      onClick={startVoiceRecognition}
                      disabled={isListening}
                      className={`p-2 rounded-md ${
                        isListening 
                          ? 'bg-red-600 text-white' 
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      {isListening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
                    </button>
                    <button
                      onClick={handleSendMessage}
                      className="p-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                    >
                      <Send className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="mt-4 text-xs text-gray-500">
                    Try asking: "When is my next class?" or "What's my schedule for today?"
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;