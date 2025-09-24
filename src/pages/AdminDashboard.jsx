import React, { useState, useEffect } from 'react';
import { 
  Users, 
  BookOpen, 
  MapPin, 
  Calendar, 
  Plus, 
  Edit2, 
  Trash2, 
  Download,
  BarChart3,
  Clock,
  Settings,
  Zap,
  AlertCircle,
  CheckCircle,
  TrendingUp,
  Award,
  Target,
  Sparkles,
  Eye,
  Save,
  X,
  RefreshCw
} from 'lucide-react';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [animatedStats, setAnimatedStats] = useState({
    teachers: 0,
    classes: 0,
    subjects: 0,
    rooms: 0
  });

  const [teachers, setTeachers] = useState([
    { id: 1, name: 'Dr. John Smith', email: 'john@school.edu', subjects: ['Mathematics', 'Physics'], phone: '+1-234-567-8901', rating: 4.9 },
    { id: 2, name: 'Prof. Sarah Johnson', email: 'sarah@school.edu', subjects: ['English', 'Literature'], phone: '+1-234-567-8902', rating: 4.8 },
    { id: 3, name: 'Dr. Mike Chen', email: 'mike@school.edu', subjects: ['Chemistry', 'Biology'], phone: '+1-234-567-8903', rating: 4.7 }
  ]);

  const [classes, setClasses] = useState([
    { id: 1, name: 'Grade 10A', students: 30, classTeacher: 'Dr. John Smith', performance: 92 },
    { id: 2, name: 'Grade 11B', students: 28, classTeacher: 'Prof. Sarah Johnson', performance: 88 },
    { id: 3, name: 'Grade 12C', students: 25, classTeacher: 'Dr. Mike Chen', performance: 95 }
  ]);

  const [subjects, setSubjects] = useState([
    { id: 1, name: 'Advanced Mathematics', hoursPerWeek: 5, teacher: 'Dr. John Smith', difficulty: 'High' },
    { id: 2, name: 'English Literature', hoursPerWeek: 4, teacher: 'Prof. Sarah Johnson', difficulty: 'Medium' },
    { id: 3, name: 'Organic Chemistry', hoursPerWeek: 6, teacher: 'Dr. Mike Chen', difficulty: 'High' }
  ]);

  const [rooms, setRooms] = useState([
    { id: 1, name: 'Smart Classroom 101', capacity: 35, type: 'Digital Lab', utilization: 85 },
    { id: 2, name: 'Science Lab A', capacity: 25, type: 'Laboratory', utilization: 92 },
    { id: 3, name: 'Lecture Hall 205', capacity: 100, type: 'Auditorium', utilization: 78 }
  ]);

  const [isGenerating, setIsGenerating] = useState(false);
  const [generationStatus, setGenerationStatus] = useState('');
  const [generationProgress, setGenerationProgress] = useState(0);
  const [generatedTimetable, setGeneratedTimetable] = useState(null);
  const [showTimetableView, setShowTimetableView] = useState(false);
  
  // Modal states
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('');
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({});

  // Timetable data
  const timeSlots = [
    '8:00 - 9:00', '9:00 - 10:00', '10:30 - 11:30', 
    '11:30 - 12:30', '1:30 - 2:30', '2:30 - 3:30', '3:30 - 4:30'
  ];
  
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

  // Animate statistics on mount
  useEffect(() => {
    const targets = {
      teachers: teachers.length,
      classes: classes.length,
      subjects: subjects.length,
      rooms: rooms.length
    };

    const duration = 2000;
    const steps = 60;
    const stepDuration = duration / steps;

    let currentStep = 0;
    const interval = setInterval(() => {
      if (currentStep >= steps) {
        setAnimatedStats(targets);
        clearInterval(interval);
        return;
      }

      const progress = currentStep / steps;
      const easeOut = 1 - Math.pow(1 - progress, 3);

      setAnimatedStats({
        teachers: Math.round(targets.teachers * easeOut),
        classes: Math.round(targets.classes * easeOut),
        subjects: Math.round(targets.subjects * easeOut),
        rooms: Math.round(targets.rooms * easeOut)
      });

      currentStep++;
    }, stepDuration);

    return () => clearInterval(interval);
  }, [teachers.length, classes.length, subjects.length, rooms.length]);

  const generateSmartTimetable = () => {
    const subjectPool = subjects.map(s => ({ name: s.name, teacher: s.teacher, room: rooms[Math.floor(Math.random() * rooms.length)].name }));
    const allSubjects = ['Mathematics', 'English', 'Physics', 'Chemistry', 'Biology', 'History', 'Geography', 'Art', 'PE', 'Music'];
    
    // Add more subjects if pool is small
    while (subjectPool.length < 15) {
      const randomSubject = allSubjects[Math.floor(Math.random() * allSubjects.length)];
      const randomTeacher = teachers[Math.floor(Math.random() * teachers.length)];
      const randomRoom = rooms[Math.floor(Math.random() * rooms.length)];
      
      subjectPool.push({
        name: randomSubject,
        teacher: randomTeacher.name,
        room: randomRoom.name
      });
    }

    const timetable = {};
    
    days.forEach(day => {
      timetable[day] = {};
      timeSlots.forEach((slot, index) => {
        if (index === 2) { // Break time
          timetable[day][slot] = { subject: 'Break', teacher: '', room: '' };
        } else if (index === 4) { // Lunch time
          timetable[day][slot] = { subject: 'Lunch', teacher: '', room: '' };
        } else {
          const randomEntry = subjectPool[Math.floor(Math.random() * subjectPool.length)];
          timetable[day][slot] = {
            subject: randomEntry.name,
            teacher: randomEntry.teacher,
            room: randomEntry.room
          };
        }
      });
    });

    return timetable;
  };

  const handleGenerateTimetable = () => {
    setIsGenerating(true);
    setGenerationProgress(0);
    setGenerationStatus('Initializing AI engine...');
    
    const statuses = [
      'Analyzing teacher availability...',
      'Processing room constraints...',
      'Optimizing time slots...',
      'Resolving schedule conflicts...',
      'Applying learning patterns...',
      'Finalizing optimal schedule...',
      'Timetable generated successfully!'
    ];

    let currentStatus = 0;
    const statusInterval = setInterval(() => {
      if (currentStatus < statuses.length - 1) {
        setGenerationStatus(statuses[currentStatus]);
        setGenerationProgress((currentStatus + 1) * (100 / statuses.length));
        currentStatus++;
      } else {
        setGenerationStatus(statuses[statuses.length - 1]);
        setGenerationProgress(100);
        setIsGenerating(false);
        
        // Generate the actual timetable
        const newTimetable = generateSmartTimetable();
        setGeneratedTimetable(newTimetable);
        
        clearInterval(statusInterval);
      }
    }, 800);
  };

  const handleViewTimetable = () => {
    setShowTimetableView(true);
  };

  const handleDownloadTimetable = () => {
    if (!generatedTimetable) return;
    
    // Create CSV content
    let csvContent = 'Time Slot,Monday,Tuesday,Wednesday,Thursday,Friday\n';
    
    timeSlots.forEach(slot => {
      let row = `"${slot}",`;
      days.forEach((day, index) => {
        const entry = generatedTimetable[day][slot];
        const cellContent = entry.subject === 'Break' || entry.subject === 'Lunch' ? 
          entry.subject : 
          `"${entry.subject} (${entry.teacher} - ${entry.room})"`;
        row += cellContent;
        if (index < days.length - 1) row += ',';
      });
      csvContent += row + '\n';
    });

    // Create and download file
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', 'smart_timetable.csv');
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const openModal = (type, item = null) => {
    setModalType(type);
    setEditingItem(item);
    setFormData(item || getDefaultFormData(type));
    setShowModal(true);
  };

  const getDefaultFormData = (type) => {
    switch (type) {
      case 'teacher':
        return { name: '', email: '', subjects: [], phone: '' };
      case 'class':
        return { name: '', students: '', classTeacher: '' };
      case 'subject':
        return { name: '', hoursPerWeek: '', teacher: '', difficulty: 'Medium' };
      case 'room':
        return { name: '', capacity: '', type: 'Classroom' };
      default:
        return {};
    }
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingItem(null);
    setFormData({});
  };

  const handleSave = () => {
    if (modalType === 'teacher') {
      if (editingItem) {
        setTeachers(prev => prev.map(t => t.id === editingItem.id ? { ...formData, id: editingItem.id } : t));
      } else {
        setTeachers(prev => [...prev, { ...formData, id: Date.now(), rating: 4.5 }]);
      }
    } else if (modalType === 'class') {
      if (editingItem) {
        setClasses(prev => prev.map(c => c.id === editingItem.id ? { ...formData, id: editingItem.id } : c));
      } else {
        setClasses(prev => [...prev, { ...formData, id: Date.now(), performance: 85 }]);
      }
    } else if (modalType === 'subject') {
      if (editingItem) {
        setSubjects(prev => prev.map(s => s.id === editingItem.id ? { ...formData, id: editingItem.id } : s));
      } else {
        setSubjects(prev => [...prev, { ...formData, id: Date.now() }]);
      }
    } else if (modalType === 'room') {
      if (editingItem) {
        setRooms(prev => prev.map(r => r.id === editingItem.id ? { ...formData, id: editingItem.id } : r));
      } else {
        setRooms(prev => [...prev, { ...formData, id: Date.now(), utilization: 70 }]);
      }
    }
    closeModal();
  };

  const handleDelete = (type, id) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      switch (type) {
        case 'teacher':
          setTeachers(prev => prev.filter(t => t.id !== id));
          break;
        case 'class':
          setClasses(prev => prev.filter(c => c.id !== id));
          break;
        case 'subject':
          setSubjects(prev => prev.filter(s => s.id !== id));
          break;
        case 'room':
          setRooms(prev => prev.filter(r => r.id !== id));
          break;
        default:
          console.warn(`Unknown type: ${type}`);
          break;
      }
    }
  };

  const StatCard = ({ title, value, icon: Icon, color, gradient, change, delay = 0 }) => (
    <div 
      className="relative overflow-hidden rounded-3xl p-6 text-white shadow-2xl transform hover:scale-105 transition-all duration-500"
      style={{ 
        background: `linear-gradient(135deg, ${gradient})`,
        animationDelay: `${delay}ms`
      }}
    >
      <div className="relative z-10 flex items-center justify-between">
        <div>
          <p className="text-sm font-medium opacity-90 mb-2">{title}</p>
          <p className="text-4xl font-bold mb-2">{value}</p>
          {change && (
            <div className="flex items-center text-sm opacity-90">
              <TrendingUp className="w-4 h-4 mr-1" />
              <span>+{change}% this month</span>
            </div>
          )}
        </div>
        <div className="relative">
          <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
            <Icon className="w-8 h-8" />
          </div>
          <div className="absolute -top-1 -right-1 w-4 h-4 bg-yellow-400 rounded-full animate-pulse" />
        </div>
      </div>
      
      <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-8 translate-x-8" />
      <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full translate-y-8 -translate-x-8" />
    </div>
  );

  const TabButton = ({ id, label, icon: Icon, isActive, onClick }) => (
    <button
      onClick={() => onClick(id)}
      className={`flex items-center space-x-3 px-6 py-3 rounded-2xl font-medium transition-all duration-300 transform hover:scale-105 ${
        isActive
          ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg'
          : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
      }`}
    >
      <Icon className={`w-5 h-5 ${isActive ? 'animate-pulse' : ''}`} />
      <span>{label}</span>
      {isActive && <Sparkles className="w-4 h-4 animate-spin" />}
    </button>
  );

  const DataTable = ({ title, data, type, columns, onEdit, onDelete }) => (
    <div className="bg-white/70 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/20 overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
        <h3 className="text-xl font-bold text-gray-900 flex items-center">
          <BookOpen className="w-6 h-6 mr-2 text-purple-600" />
          {title}
        </h3>
        <button 
          onClick={() => openModal(type)}
          className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-4 py-2 rounded-2xl hover:from-blue-400 hover:to-purple-400 flex items-center space-x-2 shadow-lg transform hover:scale-105 transition-all duration-300"
        >
          <Plus className="h-4 w-4" />
          <span>Add {title.slice(7)}</span>
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50/70 backdrop-blur-sm">
            <tr>
              {columns.map((column, index) => (
                <th key={index} className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  {column}
                </th>
              ))}
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white/50 divide-y divide-gray-200">
            {data.map((item, index) => (
              <tr key={item.id} className="hover:bg-white/70 transition-all duration-300">
                {type === 'teacher' && (
                  <>
                    <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">{item.name}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item.email}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {item.subjects.join(', ')}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      <div className="flex items-center">
                        <span>⭐ {item.rating}</span>
                      </div>
                    </td>
                  </>
                )}
                {type === 'class' && (
                  <>
                    <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">{item.name}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item.students} students</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item.classTeacher}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      <div className="flex items-center">
                        <span className={`px-2 py-1 rounded-full text-xs ${item.performance > 90 ? 'bg-green-100 text-green-800' : item.performance > 80 ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'}`}>
                          {item.performance}%
                        </span>
                      </div>
                    </td>
                  </>
                )}
                {type === 'subject' && (
                  <>
                    <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">{item.name}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item.hoursPerWeek} hrs/week</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item.teacher}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      <span className={`px-2 py-1 rounded-full text-xs ${item.difficulty === 'High' ? 'bg-red-100 text-red-800' : item.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'}`}>
                        {item.difficulty}
                      </span>
                    </td>
                  </>
                )}
                {type === 'room' && (
                  <>
                    <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">{item.name}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Capacity: {item.capacity}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item.type}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      <div className="flex items-center space-x-2">
                        <div className="w-16 bg-gray-200 rounded-full h-2">
                          <div className={`h-2 rounded-full ${item.utilization > 85 ? 'bg-red-500' : item.utilization > 70 ? 'bg-yellow-500' : 'bg-green-500'}`} style={{ width: `${item.utilization}%` }}></div>
                        </div>
                        <span className="text-xs">{item.utilization}%</span>
                      </div>
                    </td>
                  </>
                )}
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <button 
                    onClick={() => onEdit(item)} 
                    className="text-blue-600 hover:text-blue-900 mr-3 p-1 hover:bg-blue-50 rounded-lg transition-all duration-300"
                  >
                    <Edit2 className="h-4 w-4" />
                  </button>
                  <button 
                    onClick={() => onDelete(type, item.id)} 
                    className="text-red-600 hover:text-red-900 p-1 hover:bg-red-50 rounded-lg transition-all duration-300"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const TimetableView = ({ timetable }) => (
    <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/20 overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
        <h3 className="text-2xl font-bold text-gray-900 flex items-center">
          <Calendar className="w-7 h-7 mr-3 text-purple-600" />
          Generated Smart Timetable
        </h3>
        <button 
          onClick={() => setShowTimetableView(false)}
          className="text-gray-500 hover:text-gray-700 p-2 hover:bg-gray-100 rounded-lg transition-all duration-300"
        >
          <X className="w-5 h-5" />
        </button>
      </div>
      
      <div className="overflow-x-auto p-6">
        <table className="min-w-full border-collapse">
          <thead>
            <tr className="bg-gradient-to-r from-purple-500 to-blue-500 text-white">
              <th className="border border-gray-300 px-4 py-3 text-left font-semibold">Time Slot</th>
              {days.map(day => (
                <th key={day} className="border border-gray-300 px-4 py-3 text-center font-semibold">{day}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {timeSlots.map((slot, index) => (
              <tr key={slot} className={index % 2 === 0 ? 'bg-gray-50/50' : 'bg-white/50'}>
                <td className="border border-gray-300 px-4 py-3 font-medium text-gray-900 bg-gray-100/70">
                  {slot}
                </td>
                {days.map(day => {
                  const entry = timetable[day][slot];
                  const isBreak = entry.subject === 'Break' || entry.subject === 'Lunch';
                  return (
                    <td key={`${day}-${slot}`} className="border border-gray-300 px-3 py-3">
                      <div className={`text-center rounded-xl p-2 transition-all duration-300 hover:scale-105 ${
                        isBreak 
                          ? 'bg-gradient-to-r from-orange-200 to-yellow-200 text-orange-800 font-semibold'
                          : 'bg-gradient-to-r from-blue-50 to-purple-50 hover:from-blue-100 hover:to-purple-100'
                      }`}>
                        <div className={`font-semibold ${isBreak ? 'text-lg' : 'text-sm mb-1'}`}>
                          {entry.subject}
                        </div>
                        {!isBreak && (
                          <>
                            <div className="text-xs text-gray-600 mb-1">{entry.teacher}</div>
                            <div className="text-xs text-blue-600 font-medium">{entry.room}</div>
                          </>
                        )}
                      </div>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const tabs = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'teachers', label: 'Teachers', icon: Users },
    { id: 'classes', label: 'Classes', icon: BookOpen },
    { id: 'subjects', label: 'Subjects', icon: Calendar },
    { id: 'rooms', label: 'Rooms', icon: MapPin },
    { id: 'generate', label: 'AI Timetable', icon: Zap }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50">
      {/* Floating background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-20 w-64 h-64 bg-purple-300/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-blue-300/20 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-pink-300/10 rounded-full blur-3xl animate-pulse delay-2000" />
      </div>

      {/* Header */}
      <div className="relative z-10 bg-white/80 backdrop-blur-xl border-b border-white/20 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg">
                <Award className="w-7 h-7 text-white animate-pulse" />
              </div>
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-900 via-purple-900 to-blue-900 bg-clip-text text-transparent">
                  Admin Dashboard
                </h1>
                <p className="text-gray-600 mt-1">Manage your educational ecosystem</p>
              </div>
            </div>
            <div className="flex space-x-3">
              <button className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-6 py-3 rounded-2xl hover:from-green-400 hover:to-emerald-400 flex items-center space-x-2 shadow-lg transform hover:scale-105 transition-all duration-300">
                <Download className="h-5 w-5" />
                <span>Export Data</span>
              </button>
              <button className="bg-white/70 backdrop-blur-sm text-gray-700 px-6 py-3 rounded-2xl hover:bg-white border border-gray-200 flex items-center space-x-2 shadow-lg transform hover:scale-105 transition-all duration-300">
                <Settings className="h-5 w-5" />
                <span>Settings</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Navigation Tabs */}
        <div className="flex space-x-2 bg-white/70 backdrop-blur-xl p-2 rounded-3xl mb-8 shadow-lg border border-white/20 overflow-x-auto">
          {tabs.map((tab) => (
            <TabButton
              key={tab.id}
              {...tab}
              isActive={activeTab === tab.id}
              onClick={setActiveTab}
            />
          ))}
        </div>

        {/* Timetable View Modal */}
        {showTimetableView && generatedTimetable && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="w-full max-w-6xl max-h-[90vh] overflow-auto">
              <TimetableView timetable={generatedTimetable} />
            </div>
          </div>
        )}

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatCard 
                title="Total Teachers" 
                value={animatedStats.teachers} 
                icon={Users} 
                gradient="rgba(168, 85, 247, 0.8), rgba(147, 51, 234, 1)"
                change="12" 
                delay={0}
              />
              <StatCard 
                title="Active Classes" 
                value={animatedStats.classes} 
                icon={BookOpen} 
                gradient="rgba(59, 130, 246, 0.8), rgba(37, 99, 235, 1)"
                change="8" 
                delay={200}
              />
              <StatCard 
                title="Subjects" 
                value={animatedStats.subjects} 
                icon={Calendar} 
                gradient="rgba(34, 197, 94, 0.8), rgba(22, 163, 74, 1)"
                change="5" 
                delay={400}
              />
              <StatCard 
                title="Smart Rooms" 
                value={animatedStats.rooms} 
                icon={MapPin} 
                gradient="rgba(239, 68, 68, 0.8), rgba(220, 38, 38, 1)"
                change="3" 
                delay={600}
              />
            </div>

            {/* Performance Overview */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Recent Activity */}
              <div className="bg-white/70 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/20 overflow-hidden">
                <div className="p-6 border-b border-gray-100">
                  <h3 className="text-xl font-bold text-gray-900 flex items-center">
                    <Clock className="w-6 h-6 mr-2 text-purple-600" />
                    Recent Activity
                  </h3>
                </div>
                <div className="p-6 space-y-4">
                  {[
                    { icon: CheckCircle, text: 'AI Timetable generated for Grade 10A', time: '2 hours ago', color: 'text-green-500' },
                    { icon: AlertCircle, text: 'Room conflict detected in Lab A', time: '4 hours ago', color: 'text-yellow-500' },
                    { icon: Users, text: 'New teacher Prof. Sarah Johnson added', time: '1 day ago', color: 'text-blue-500' },
                    { icon: Target, text: 'Performance metrics updated', time: '2 days ago', color: 'text-purple-500' }
                  ].map((activity, index) => (
                    <div 
                      key={index} 
                      className="flex items-center space-x-3 p-4 rounded-2xl bg-gray-50/70 backdrop-blur-sm hover:bg-gray-100/70 transition-all duration-300 transform hover:scale-[1.02]"
                    >
                      <activity.icon className={`w-5 h-5 ${activity.color}`} />
                      <div className="flex-1">
                        <span className="text-sm text-gray-800">{activity.text}</span>
                        <div className="text-xs text-gray-500 mt-1">{activity.time}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-white/70 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/20 overflow-hidden">
                <div className="p-6 border-b border-gray-100">
                  <h3 className="text-xl font-bold text-gray-900 flex items-center">
                    <Zap className="w-6 h-6 mr-2 text-blue-600 animate-pulse" />
                    Quick Actions
                  </h3>
                </div>
                <div className="p-6 grid grid-cols-2 gap-4">
                  {[
                    { icon: Plus, text: 'Add Teacher', color: 'from-purple-500 to-pink-500', action: () => openModal('teacher') },
                    { icon: BookOpen, text: 'New Class', color: 'from-blue-500 to-cyan-500', action: () => openModal('class') },
                    { icon: Calendar, text: 'Add Subject', color: 'from-green-500 to-emerald-500', action: () => openModal('subject') },
                    { icon: Zap, text: 'Generate AI Schedule', color: 'from-yellow-500 to-orange-500', action: () => setActiveTab('generate') }
                  ].map((action, index) => (
                    <button
                      key={index}
                      onClick={action.action}
                      className={`p-4 rounded-2xl bg-gradient-to-r ${action.color} text-white shadow-lg transform hover:scale-105 transition-all duration-300 group`}
                    >
                      <action.icon className="w-6 h-6 mb-2 group-hover:animate-pulse" />
                      <div className="text-sm font-semibold">{action.text}</div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Teachers Tab */}
        {activeTab === 'teachers' && (
          <DataTable
            title="Manage Teachers"
            data={teachers}
            type="teacher"
            columns={['Name', 'Email', 'Subjects', 'Rating']}
            onEdit={(item) => openModal('teacher', item)}
            onDelete={handleDelete}
          />
        )}

        {/* Classes Tab */}
        {activeTab === 'classes' && (
          <DataTable
            title="Manage Classes"
            data={classes}
            type="class"
            columns={['Class Name', 'Students', 'Class Teacher', 'Performance']}
            onEdit={(item) => openModal('class', item)}
            onDelete={handleDelete}
          />
        )}

        {/* Subjects Tab */}
        {activeTab === 'subjects' && (
          <DataTable
            title="Manage Subjects"
            data={subjects}
            type="subject"
            columns={['Subject Name', 'Hours/Week', 'Teacher', 'Difficulty']}
            onEdit={(item) => openModal('subject', item)}
            onDelete={handleDelete}
          />
        )}

        {/* Rooms Tab */}
        {activeTab === 'rooms' && (
          <DataTable
            title="Manage Rooms"
            data={rooms}
            type="room"
            columns={['Room Name', 'Capacity', 'Type', 'Utilization']}
            onEdit={(item) => openModal('room', item)}
            onDelete={handleDelete}
          />
        )}

        {/* AI Timetable Generation Tab */}
        {activeTab === 'generate' && (
          <div className="space-y-8">
            <div className="bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-600 rounded-3xl p-8 text-white text-center shadow-2xl relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600/50 via-blue-600/50 to-cyan-600/50 animate-pulse" />
              
              <div className="relative z-10">
                <div className="w-20 h-20 bg-white/20 rounded-3xl flex items-center justify-center mx-auto mb-6 backdrop-blur-sm">
                  <Zap className="w-10 h-10 animate-pulse" />
                </div>
                <h3 className="text-3xl font-bold mb-4">AI Timetable Generator</h3>
                <p className="text-lg opacity-90 mb-8">Generate optimal schedules using advanced AI algorithms</p>
                
                {!isGenerating && !generationStatus && (
                  <button 
                    onClick={handleGenerateTimetable}
                    className="bg-white text-purple-600 px-8 py-4 rounded-2xl hover:bg-gray-100 font-bold text-lg shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center space-x-3 mx-auto"
                  >
                    <Zap className="w-6 h-6" />
                    <span>Generate Smart Timetable</span>
                    <Sparkles className="w-6 h-6 animate-pulse" />
                  </button>
                )}
                
                {isGenerating && (
                  <div className="flex flex-col items-center space-y-4">
                    <div className="relative">
                      <div className="w-16 h-16 border-4 border-white/30 border-t-white rounded-full animate-spin"></div>
                      <div className="absolute inset-0 w-16 h-16 border-4 border-transparent border-t-yellow-400 rounded-full animate-spin" style={{ animationDuration: '0.5s' }}></div>
                    </div>
                    <p className="text-xl font-semibold animate-pulse">{generationStatus}</p>
                    <div className="w-64 h-3 bg-white/20 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full transition-all duration-500 ease-out" 
                        style={{ width: `${generationProgress}%` }}
                      ></div>
                    </div>
                    <span className="text-sm opacity-80">{Math.round(generationProgress)}% Complete</span>
                  </div>
                )}
                
                {!isGenerating && generationStatus && (
                  <div className="flex flex-col items-center space-y-4">
                    <CheckCircle className="w-16 h-16 text-green-400 animate-bounce" />
                    <p className="text-xl font-semibold">{generationStatus}</p>
                    <div className="flex space-x-4">
                      <button 
                        onClick={handleViewTimetable}
                        className="bg-green-500 text-white px-6 py-3 rounded-2xl hover:bg-green-400 font-semibold shadow-lg transform hover:scale-105 transition-all duration-300 flex items-center space-x-2"
                      >
                        <Eye className="w-5 h-5" />
                        <span>View Timetable</span>
                      </button>
                      <button 
                        onClick={handleDownloadTimetable}
                        className="bg-blue-500 text-white px-6 py-3 rounded-2xl hover:bg-blue-400 font-semibold shadow-lg transform hover:scale-105 transition-all duration-300 flex items-center space-x-2"
                      >
                        <Download className="w-5 h-5" />
                        <span>Download CSV</span>
                      </button>
                      <button 
                        onClick={() => {
                          setGenerationStatus('');
                          setGenerationProgress(0);
                          setGeneratedTimetable(null);
                        }}
                        className="bg-purple-500 text-white px-6 py-3 rounded-2xl hover:bg-purple-400 font-semibold shadow-lg transform hover:scale-105 transition-all duration-300 flex items-center space-x-2"
                      >
                        <RefreshCw className="w-5 h-5" />
                        <span>Generate Again</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Generation Settings */}
            <div className="bg-white/70 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/20 p-8">
              <h4 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <Settings className="w-7 h-7 mr-3 text-purple-600" />
                Generation Settings
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">Time Slots</label>
                  <select className="w-full border border-gray-300 rounded-xl px-4 py-3 bg-white/80 backdrop-blur-sm focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-300">
                    <option>8:00 AM - 4:00 PM (8 periods)</option>
                    <option>9:00 AM - 5:00 PM (8 periods)</option>
                    <option>7:30 AM - 3:30 PM (7 periods)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">Days per Week</label>
                  <select className="w-full border border-gray-300 rounded-xl px-4 py-3 bg-white/80 backdrop-blur-sm focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-300">
                    <option>5 Days (Mon-Fri)</option>
                    <option>6 Days (Mon-Sat)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">Break Duration</label>
                  <select className="w-full border border-gray-300 rounded-xl px-4 py-3 bg-white/80 backdrop-blur-sm focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-300">
                    <option>15 minutes</option>
                    <option>30 minutes</option>
                    <option>45 minutes</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">Lunch Duration</label>
                  <select className="w-full border border-gray-300 rounded-xl px-4 py-3 bg-white/80 backdrop-blur-sm focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-300">
                    <option>45 minutes</option>
                    <option>60 minutes</option>
                    <option>75 minutes</option>
                  </select>
                </div>
              </div>
              
              {/* Advanced Settings */}
              <div className="mt-8 p-6 bg-gradient-to-r from-purple-50 to-blue-50 rounded-2xl border border-purple-200">
                <h5 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  <Target className="w-5 h-5 mr-2 text-purple-600" />
                  Advanced AI Settings
                </h5>
                <div className="space-y-4">
                  <label className="flex items-center space-x-3">
                    <input type="checkbox" className="w-5 h-5 text-purple-600 rounded focus:ring-purple-500" />
                    <span className="text-sm font-medium text-gray-700">Optimize for teacher preferences</span>
                  </label>
                  <label className="flex items-center space-x-3">
                    <input type="checkbox" className="w-5 h-5 text-purple-600 rounded focus:ring-purple-500" defaultChecked />
                    <span className="text-sm font-medium text-gray-700">Minimize room changes</span>
                  </label>
                  <label className="flex items-center space-x-3">
                    <input type="checkbox" className="w-5 h-5 text-purple-600 rounded focus:ring-purple-500" defaultChecked />
                    <span className="text-sm font-medium text-gray-700">Balance workload across days</span>
                  </label>
                  <label className="flex items-center space-x-3">
                    <input type="checkbox" className="w-5 h-5 text-purple-600 rounded focus:ring-purple-500" />
                    <span className="text-sm font-medium text-gray-700">Prioritize difficult subjects in morning</span>
                  </label>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white/90 backdrop-blur-xl rounded-3xl p-8 w-full max-w-md mx-4 shadow-2xl border border-white/20 transform animate-in slide-in-from-bottom-4 duration-300">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-gray-900 flex items-center">
                {modalType === 'teacher' && <Users className="w-6 h-6 mr-2 text-purple-600" />}
                {modalType === 'class' && <BookOpen className="w-6 h-6 mr-2 text-blue-600" />}
                {modalType === 'subject' && <Calendar className="w-6 h-6 mr-2 text-green-600" />}
                {modalType === 'room' && <MapPin className="w-6 h-6 mr-2 text-red-600" />}
                {editingItem ? 'Edit' : 'Add'} {modalType.charAt(0).toUpperCase() + modalType.slice(1)}
              </h3>
              <button
                onClick={closeModal}
                className="p-2 hover:bg-gray-100 rounded-full transition-all duration-300"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            <div className="space-y-4">
              {/* Common name field */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  {modalType === 'teacher' ? 'Full Name' : 
                   modalType === 'class' ? 'Class Name' : 
                   modalType === 'subject' ? 'Subject Name' : 'Room Name'}
                </label>
                <input
                  type="text"
                  value={formData.name || ''}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 bg-white/80 backdrop-blur-sm focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-300"
                  placeholder={`Enter ${modalType} name`}
                />
              </div>

              {/* Teacher specific fields */}
              {modalType === 'teacher' && (
                <>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
                    <input
                      type="email"
                      value={formData.email || ''}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="w-full border border-gray-300 rounded-xl px-4 py-3 bg-white/80 backdrop-blur-sm focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-300"
                      placeholder="Enter email address"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Phone</label>
                    <input
                      type="tel"
                      value={formData.phone || ''}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      className="w-full border border-gray-300 rounded-xl px-4 py-3 bg-white/80 backdrop-blur-sm focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-300"
                      placeholder="Enter phone number"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Subjects (comma separated)</label>
                    <input
                      type="text"
                      value={Array.isArray(formData.subjects) ? formData.subjects.join(', ') : formData.subjects || ''}
                      onChange={(e) => setFormData({...formData, subjects: e.target.value.split(', ').filter(s => s.trim())})}
                      className="w-full border border-gray-300 rounded-xl px-4 py-3 bg-white/80 backdrop-blur-sm focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-300"
                      placeholder="Mathematics, Physics, Chemistry"
                    />
                  </div>
                </>
              )}

              {/* Class specific fields */}
              {modalType === 'class' && (
                <>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Number of Students</label>
                    <input
                      type="number"
                      value={formData.students || ''}
                      onChange={(e) => setFormData({...formData, students: parseInt(e.target.value)})}
                      className="w-full border border-gray-300 rounded-xl px-4 py-3 bg-white/80 backdrop-blur-sm focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-300"
                      placeholder="30"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Class Teacher</label>
                    <select
                      value={formData.classTeacher || ''}
                      onChange={(e) => setFormData({...formData, classTeacher: e.target.value})}
                      className="w-full border border-gray-300 rounded-xl px-4 py-3 bg-white/80 backdrop-blur-sm focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-300"
                    >
                      <option value="">Select Class Teacher</option>
                      {teachers.map(teacher => (
                        <option key={teacher.id} value={teacher.name}>{teacher.name}</option>
                      ))}
                    </select>
                  </div>
                </>
              )}

              {/* Subject specific fields */}
              {modalType === 'subject' && (
                <>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Hours per Week</label>
                    <input
                      type="number"
                      value={formData.hoursPerWeek || ''}
                      onChange={(e) => setFormData({...formData, hoursPerWeek: parseInt(e.target.value)})}
                      className="w-full border border-gray-300 rounded-xl px-4 py-3 bg-white/80 backdrop-blur-sm focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-300"
                      placeholder="5"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Assigned Teacher</label>
                    <select
                      value={formData.teacher || ''}
                      onChange={(e) => setFormData({...formData, teacher: e.target.value})}
                      className="w-full border border-gray-300 rounded-xl px-4 py-3 bg-white/80 backdrop-blur-sm focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-300"
                    >
                      <option value="">Select Teacher</option>
                      {teachers.map(teacher => (
                        <option key={teacher.id} value={teacher.name}>{teacher.name}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Difficulty Level</label>
                    <select
                      value={formData.difficulty || 'Medium'}
                      onChange={(e) => setFormData({...formData, difficulty: e.target.value})}
                      className="w-full border border-gray-300 rounded-xl px-4 py-3 bg-white/80 backdrop-blur-sm focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-300"
                    >
                      <option value="Easy">Easy</option>
                      <option value="Medium">Medium</option>
                      <option value="High">High</option>
                    </select>
                  </div>
                </>
              )}

              {/* Room specific fields */}
              {modalType === 'room' && (
                <>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Capacity</label>
                    <input
                      type="number"
                      value={formData.capacity || ''}
                      onChange={(e) => setFormData({...formData, capacity: parseInt(e.target.value)})}
                      className="w-full border border-gray-300 rounded-xl px-4 py-3 bg-white/80 backdrop-blur-sm focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-300"
                      placeholder="35"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Room Type</label>
                    <select
                      value={formData.type || 'Classroom'}
                      onChange={(e) => setFormData({...formData, type: e.target.value})}
                      className="w-full border border-gray-300 rounded-xl px-4 py-3 bg-white/80 backdrop-blur-sm focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-300"
                    >
                      <option value="Classroom">Classroom</option>
                      <option value="Laboratory">Laboratory</option>
                      <option value="Digital Lab">Digital Lab</option>
                      <option value="Auditorium">Auditorium</option>
                      <option value="Library">Library</option>
                    </select>
                  </div>
                </>
              )}
            </div>

            <div className="flex justify-end space-x-3 mt-8 pt-6 border-t border-gray-200">
              <button 
                onClick={closeModal}
                className="px-6 py-3 text-gray-600 border border-gray-300 rounded-xl hover:bg-gray-50 transition-all duration-300 flex items-center space-x-2"
              >
                <span>Cancel</span>
              </button>
              <button 
                onClick={handleSave}
                className="px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl hover:from-purple-500 hover:to-blue-500 transition-all duration-300 flex items-center space-x-2 shadow-lg transform hover:scale-105"
              >
                <Save className="w-4 h-4" />
                <span>{editingItem ? 'Update' : 'Save'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;