import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import {
  Calendar,
  Clock,
  BookOpen,
  Users,
  Bell,
  AlertTriangle,
  CheckCircle,
  MapPin,
  GraduationCap
} from 'lucide-react';

const TeacherDashboard = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const [dashboardData, setDashboardData] = useState({
    stats: {
      totalClasses: 0,
      todayClasses: 0,
      totalStudents: 0,
      upcomingClass: null
    },
    assignedClasses: [],
    timetable: [],
    notifications: [],
    weeklySchedule: []
  });

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        const mockData = {
          stats: {
            totalClasses: 12,
            todayClasses: 4,
            totalStudents: 156,
            upcomingClass: {
              subject: "Advanced Mathematics",
              time: "10:30 AM",
              room: "Room 201",
              class: "Grade 12-A"
            }
          },
          assignedClasses: [
            {
              id: 1,
              className: "Grade 12-A",
              subject: "Advanced Mathematics",
              studentsCount: 28,
              room: "Room 201",
              schedule: "Mon, Wed, Fri - 10:30 AM"
            },
            {
              id: 2,
              className: "Grade 11-B",
              subject: "Algebra",
              studentsCount: 32,
              room: "Room 105",
              schedule: "Tue, Thu - 9:00 AM"
            },
            {
              id: 3,
              className: "Grade 10-C",
              subject: "Basic Mathematics",
              studentsCount: 25,
              room: "Room 102",
              schedule: "Mon, Wed, Fri - 2:00 PM"
            },
            {
              id: 4,
              className: "Grade 9-A",
              subject: "Introduction to Algebra",
              studentsCount: 30,
              room: "Room 108",
              schedule: "Tue, Thu - 11:30 AM"
            }
          ],
          notifications: [
            {
              id: 1,
              type: 'schedule_change',
              title: 'Schedule Change Alert',
              message: 'Your Grade 12-A class has been moved from Room 201 to Room 305 for tomorrow.',
              time: '2 hours ago',
              read: false
            },
            {
              id: 2,
              type: 'new_assignment',
              title: 'New Class Assignment',
              message: 'You have been assigned to teach Grade 11-C starting next week.',
              time: '1 day ago',
              read: false
            },
            {
              id: 3,
              type: 'system',
              title: 'Timetable Updated',
              message: 'The weekly timetable has been updated. Please review your schedule.',
              time: '2 days ago',
              read: true
            }
          ],
          weeklySchedule: [
            {
              day: 'Monday',
              classes: [
                { time: '9:00 AM', subject: 'Advanced Mathematics', class: 'Grade 12-A', room: 'Room 201' },
                { time: '11:30 AM', subject: 'Basic Mathematics', class: 'Grade 10-C', room: 'Room 102' },
                { time: '2:00 PM', subject: 'Algebra', class: 'Grade 11-B', room: 'Room 105' }
              ]
            },
            {
              day: 'Tuesday',
              classes: [
                { time: '10:30 AM', subject: 'Introduction to Algebra', class: 'Grade 9-A', room: 'Room 108' },
                { time: '1:00 PM', subject: 'Advanced Mathematics', class: 'Grade 12-A', room: 'Room 201' }
              ]
            },
            {
              day: 'Wednesday',
              classes: [
                { time: '9:00 AM', subject: 'Advanced Mathematics', class: 'Grade 12-A', room: 'Room 201' },
                { time: '11:30 AM', subject: 'Basic Mathematics', class: 'Grade 10-C', room: 'Room 102' }
              ]
            },
            {
              day: 'Thursday',
              classes: [
                { time: '10:30 AM', subject: 'Introduction to Algebra', class: 'Grade 9-A', room: 'Room 108' },
                { time: '2:30 PM', subject: 'Algebra', class: 'Grade 11-B', room: 'Room 105' }
              ]
            },
            {
              day: 'Friday',
              classes: [
                { time: '9:00 AM', subject: 'Advanced Mathematics', class: 'Grade 12-A', room: 'Room 201' },
                { time: '11:30 AM', subject: 'Basic Mathematics', class: 'Grade 10-C', room: 'Room 102' }
              ]
            }
          ]
        };
        
        setDashboardData(mockData);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
        // Don't redirect on error, just show error state
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const markNotificationAsRead = (notificationId) => {
    setDashboardData(prev => ({
      ...prev,
      notifications: prev.notifications.map(notif =>
        notif.id === notificationId ? { ...notif, read: true } : notif
      )
    }));
  };

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'schedule_change':
        return <AlertTriangle className="h-5 w-5 text-amber-500" />;
      case 'new_assignment':
        return <Bell className="h-5 w-5 text-blue-500" />;
      default:
        return <CheckCircle className="h-5 w-5 text-green-500" />;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Welcome back, {user?.name || 'Teacher'}
              </h1>
              <p className="text-gray-600 mt-1">
                Here's your teaching dashboard for today
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <div className="text-sm text-gray-500">Today's Date</div>
                <div className="font-semibold text-gray-900">
                  {new Date().toLocaleDateString('en-US', { 
                    weekday: 'long', 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Classes</p>
                <p className="text-3xl font-bold text-gray-900">{dashboardData.stats.totalClasses}</p>
              </div>
              <div className="h-12 w-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <BookOpen className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Today's Classes</p>
                <p className="text-3xl font-bold text-gray-900">{dashboardData.stats.todayClasses}</p>
              </div>
              <div className="h-12 w-12 bg-green-100 rounded-lg flex items-center justify-center">
                <Calendar className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Students</p>
                <p className="text-3xl font-bold text-gray-900">{dashboardData.stats.totalStudents}</p>
              </div>
              <div className="h-12 w-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <Users className="h-6 w-6 text-purple-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Next Class</p>
                <p className="text-lg font-bold text-gray-900">{dashboardData.stats.upcomingClass?.time || 'None'}</p>
                <p className="text-sm text-gray-500">{dashboardData.stats.upcomingClass?.subject || ''}</p>
              </div>
              <div className="h-12 w-12 bg-amber-100 rounded-lg flex items-center justify-center">
                <Clock className="h-6 w-6 text-amber-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="mb-8">
          <nav className="flex space-x-8">
            {[
              { id: 'overview', name: 'Overview', icon: GraduationCap },
              { id: 'timetable', name: 'My Timetable', icon: Calendar },
              { id: 'notifications', name: 'Notifications', icon: Bell }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center px-1 py-4 border-b-2 font-medium text-sm ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <tab.icon className="h-5 w-5 mr-2" />
                {tab.name}
                {tab.id === 'notifications' && dashboardData.notifications.filter(n => !n.read).length > 0 && (
                  <span className="ml-2 bg-red-100 text-red-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                    {dashboardData.notifications.filter(n => !n.read).length}
                  </span>
                )}
              </button>
            ))}
          </nav>
        </div>

        {/* Tab Content */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* Upcoming Class Alert */}
            {dashboardData.stats.upcomingClass && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                <div className="flex items-start">
                  <Clock className="h-6 w-6 text-blue-600 mt-1" />
                  <div className="ml-4">
                    <h3 className="text-lg font-semibold text-blue-900">Next Class</h3>
                    <div className="mt-2 text-blue-800">
                      <p className="font-medium">{dashboardData.stats.upcomingClass.subject}</p>
                      <div className="flex items-center mt-1 space-x-4">
                        <span className="flex items-center">
                          <Clock className="h-4 w-4 mr-1" />
                          {dashboardData.stats.upcomingClass.time}
                        </span>
                        <span className="flex items-center">
                          <MapPin className="h-4 w-4 mr-1" />
                          {dashboardData.stats.upcomingClass.room}
                        </span>
                        <span className="flex items-center">
                          <Users className="h-4 w-4 mr-1" />
                          {dashboardData.stats.upcomingClass.class}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Assigned Classes */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
              <div className="px-6 py-4 border-b border-gray-200">
                <h2 className="text-xl font-semibold text-gray-900">My Assigned Classes</h2>
              </div>
              <div className="divide-y divide-gray-200">
                {dashboardData.assignedClasses.map((classItem) => (
                  <div key={classItem.id} className="px-6 py-4 hover:bg-gray-50">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <h3 className="text-lg font-medium text-gray-900">{classItem.className}</h3>
                        <p className="text-blue-600 font-medium">{classItem.subject}</p>
                        <div className="flex items-center mt-2 space-x-6 text-sm text-gray-500">
                          <span className="flex items-center">
                            <Users className="h-4 w-4 mr-1" />
                            {classItem.studentsCount} students
                          </span>
                          <span className="flex items-center">
                            <MapPin className="h-4 w-4 mr-1" />
                            {classItem.room}
                          </span>
                          <span className="flex items-center">
                            <Calendar className="h-4 w-4 mr-1" />
                            {classItem.schedule}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'timetable' && (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900">Weekly Schedule</h2>
            </div>
            <div className="p-6 overflow-x-auto">
              <table className="min-w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4 font-semibold text-gray-900">Day</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-900">Time</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-900">Subject</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-900">Class</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-900">Room</th>
                  </tr>
                </thead>
                <tbody>
                  {dashboardData.weeklySchedule.map((daySchedule) =>
                    daySchedule.classes.map((classItem, index) => (
                      <tr key={`${daySchedule.day}-${index}`} className="border-b hover:bg-gray-50">
                        <td className="py-3 px-4 text-gray-900">{index === 0 ? daySchedule.day : ''}</td>
                        <td className="py-3 px-4 text-gray-600">{classItem.time}</td>
                        <td className="py-3 px-4 text-blue-600 font-medium">{classItem.subject}</td>
                        <td className="py-3 px-4 text-gray-600">{classItem.class}</td>
                        <td className="py-3 px-4 text-gray-600">{classItem.room}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'notifications' && (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900">Notifications</h2>
            </div>
            <div className="divide-y divide-gray-200">
              {dashboardData.notifications.length === 0 ? (
                <div className="px-6 py-12 text-center">
                  <Bell className="mx-auto h-12 w-12 text-gray-400" />
                  <h3 className="mt-2 text-sm font-medium text-gray-900">No notifications</h3>
                  <p className="mt-1 text-sm text-gray-500">You're all caught up!</p>
                </div>
              ) : (
                dashboardData.notifications.map((notification) => (
                  <div
                    key={notification.id}
                    className={`px-6 py-4 hover:bg-gray-50 cursor-pointer ${
                      !notification.read ? 'bg-blue-50 border-l-4 border-blue-500' : ''
                    }`}
                    onClick={() => markNotificationAsRead(notification.id)}
                  >
                    <div className="flex items-start">
                      {getNotificationIcon(notification.type)}
                      <div className="ml-4 flex-1">
                        <div className="flex items-center justify-between">
                          <h3 className={`text-sm font-medium ${
                            !notification.read ? 'text-gray-900' : 'text-gray-600'
                          }`}>
                            {notification.title}
                          </h3>
                          <span className="text-xs text-gray-500">{notification.time}</span>
                        </div>
                        <p className="text-sm text-gray-600 mt-1">{notification.message}</p>
                        {!notification.read && (
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 mt-2">
                            New
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TeacherDashboard;