import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, Area, AreaChart } from 'recharts';
import { TrendingUp, Users, MapPin, BookOpen, Clock, AlertCircle, CheckCircle, Calendar } from 'lucide-react';

const Analytics = () => {
  const [analyticsData, setAnalyticsData] = useState({});
  const [timeRange, setTimeRange] = useState('week');
  const [selectedMetric, setSelectedMetric] = useState('teacher-load');

  // Sample analytics data
  useEffect(() => {
    setAnalyticsData({
      teacherWorkload: [
        { teacher: 'Dr. Sarah Johnson', hours: 28, classes: 6, subjects: 2, efficiency: 85 },
        { teacher: 'Prof. Michael Chen', hours: 24, classes: 5, subjects: 1, efficiency: 92 },
        { teacher: 'Ms. Emily Davis', hours: 30, classes: 7, subjects: 2, efficiency: 78 },
        { teacher: 'Dr. James Wilson', hours: 26, classes: 6, subjects: 1, efficiency: 88 },
        { teacher: 'Prof. Lisa Brown', hours: 22, classes: 4, subjects: 1, efficiency: 95 }
      ],
      roomUtilization: [
        { room: 'Room A101', utilization: 85, capacity: 35, hoursUsed: 34, totalHours: 40 },
        { room: 'Room A102', utilization: 78, capacity: 30, hoursUsed: 31, totalHours: 40 },
        { room: 'Lab B201', utilization: 92, capacity: 25, hoursUsed: 37, totalHours: 40 },
        { room: 'Lab B202', utilization: 68, capacity: 25, hoursUsed: 27, totalHours: 40 },
        { room: 'Auditorium', utilization: 45, capacity: 100, hoursUsed: 18, totalHours: 40 }
      ],
      freeSlots: [
        { day: 'Monday', slots: 12, total: 40 },
        { day: 'Tuesday', slots: 8, total: 40 },
        { day: 'Wednesday', slots: 15, total: 40 },
        { day: 'Thursday', slots: 10, total: 40 },
        { day: 'Friday', slots: 18, total: 40 }
      ],
      subjectDistribution: [
        { subject: 'Mathematics', hours: 25, teachers: 3, classes: 8 },
        { subject: 'Physics', hours: 20, teachers: 2, classes: 6 },
        { subject: 'Chemistry', hours: 18, teachers: 2, classes: 5 },
        { subject: 'Computer Science', hours: 22, teachers: 2, classes: 7 },
        { subject: 'English', hours: 15, teachers: 2, classes: 5 },
        { subject: 'History', hours: 12, teachers: 1, classes: 4 }
      ],
      weeklyTrends: [
        { week: 'Week 1', conflicts: 3, efficiency: 82, satisfaction: 78 },
        { week: 'Week 2', conflicts: 1, efficiency: 87, satisfaction: 85 },
        { week: 'Week 3', conflicts: 2, efficiency: 85, satisfaction: 82 },
        { week: 'Week 4', conflicts: 0, efficiency: 92, satisfaction: 90 }
      ],
      dailyStats: {
        totalClasses: 156,
        activeTeachers: 15,
        roomsInUse: 12,
        conflictsResolved: 8,
        efficiency: 87,
        satisfaction: 85
      }
    });
  }, []);

  const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#06B6D4'];

  const MetricCard = ({ title, value, change, icon: Icon, color }) => (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
          {change && (
            <p className={`text-sm mt-1 flex items-center ${change > 0 ? 'text-green-600' : 'text-red-600'}`}>
              <TrendingUp className="w-4 h-4 mr-1" />
              {change > 0 ? '+' : ''}{change}% from last week
            </p>
          )}
        </div>
        <div className={`p-3 rounded-full bg-${color}-100`}>
          <Icon className={`w-6 h-6 text-${color}-600`} />
        </div>
      </div>
    </div>
  );

  const renderTeacherWorkload = () => (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Teacher Workload Analysis</h3>
        <select className="px-3 py-2 border border-gray-300 rounded-md text-sm">
          <option>This Week</option>
          <option>This Month</option>
          <option>This Semester</option>
        </select>
      </div>
      
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={analyticsData.teacherWorkload}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="teacher" tick={{ fontSize: 12 }} />
            <YAxis />
            <Tooltip />
            <Bar dataKey="hours" fill="#3B82F6" name="Weekly Hours" />
            <Bar dataKey="efficiency" fill="#10B981" name="Efficiency %" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-4">
        <div className="text-center">
          <p className="text-2xl font-bold text-blue-600">26.4</p>
          <p className="text-sm text-gray-600">Avg Hours/Teacher</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold text-green-600">87.6%</p>
          <p className="text-sm text-gray-600">Avg Efficiency</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold text-purple-600">5.6</p>
          <p className="text-sm text-gray-600">Avg Classes/Teacher</p>
        </div>
      </div>
    </div>
  );

  const renderRoomUtilization = () => (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Room Utilization</h3>
        <div className="flex items-center space-x-2">
          <span className="text-sm text-gray-600">Target: 80%</span>
        </div>
      </div>

      <div className="space-y-4">
        {analyticsData.roomUtilization?.map((room, index) => (
          <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div className="flex items-center space-x-3">
              <MapPin className="w-5 h-5 text-gray-400" />
              <div>
                <p className="font-medium text-gray-900">{room.room}</p>
                <p className="text-sm text-gray-600">Capacity: {room.capacity} | {room.hoursUsed}/{room.totalHours} hours</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-20 bg-gray-200 rounded-full h-2">
                <div 
                  className={`h-2 rounded-full ${room.utilization >= 80 ? 'bg-green-500' : room.utilization >= 60 ? 'bg-yellow-500' : 'bg-red-500'}`}
                  style={{ width: `${room.utilization}%` }}
                ></div>
              </div>
              <span className={`font-semibold ${room.utilization >= 80 ? 'text-green-600' : room.utilization >= 60 ? 'text-yellow-600' : 'text-red-600'}`}>
                {room.utilization}%
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 p-3 bg-blue-50 rounded-lg">
        <div className="flex items-center">
          <AlertCircle className="w-5 h-5 text-blue-600 mr-2" />
          <p className="text-sm text-blue-800">
            <span className="font-medium">Recommendation:</span> Lab B201 is over-utilized (92%). Consider redistributing some sessions.
          </p>
        </div>
      </div>
    </div>
  );

  const renderSubjectDistribution = () => (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Subject Distribution</h3>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={analyticsData.subjectDistribution}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ subject, percent }) => `${subject} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="hours"
              >
                {analyticsData.subjectDistribution?.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="space-y-3">
          {analyticsData.subjectDistribution?.map((subject, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <div 
                  className="w-4 h-4 rounded-full" 
                  style={{ backgroundColor: COLORS[index % COLORS.length] }}
                ></div>
                <div>
                  <p className="font-medium text-gray-900">{subject.subject}</p>
                  <p className="text-sm text-gray-600">{subject.teachers} teachers, {subject.classes} classes</p>
                </div>
              </div>
              <span className="font-semibold text-gray-900">{subject.hours}h</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderWeeklyTrends = () => (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Weekly Performance Trends</h3>
      
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={analyticsData.weeklyTrends}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="week" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="efficiency" stroke="#10B981" strokeWidth={3} name="Efficiency %" />
            <Line type="monotone" dataKey="satisfaction" stroke="#3B82F6" strokeWidth={3} name="Satisfaction %" />
            <Line type="monotone" dataKey="conflicts" stroke="#EF4444" strokeWidth={3} name="Conflicts" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-4 flex justify-center space-x-6">
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
          <span className="text-sm text-gray-600">Efficiency</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
          <span className="text-sm text-gray-600">Satisfaction</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-red-500 rounded-full"></div>
          <span className="text-sm text-gray-600">Conflicts</span>
        </div>
      </div>
    </div>
  );

  const renderFreeSlots = () => (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Free Slot Analysis</h3>
      
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={analyticsData.freeSlots}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip />
            <Area type="monotone" dataKey="slots" stackId="1" stroke="#8B5CF6" fill="#8B5CF6" fillOpacity={0.6} name="Free Slots" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-4 p-3 bg-purple-50 rounded-lg">
        <div className="flex items-center">
          <Clock className="w-5 h-5 text-purple-600 mr-2" />
          <p className="text-sm text-purple-800">
            <span className="font-medium">Insight:</span> Friday has the most free slots (18). Consider scheduling makeup classes or activities.
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto p-6 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Analytics Dashboard</h1>
        <p className="text-gray-600">Comprehensive insights into timetable performance and resource utilization</p>
      </div>

      {/* Time Range Selector */}
      <div className="mb-6 flex space-x-2">
        {['week', 'month', 'semester'].map((range) => (
          <button
            key={range}
            onClick={() => setTimeRange(range)}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              timeRange === range
                ? 'bg-blue-500 text-white shadow-md'
                : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
            }`}
          >
            This {range.charAt(0).toUpperCase() + range.slice(1)}
          </button>
        ))}
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <MetricCard
          title="Total Classes"
          value={analyticsData.dailyStats?.totalClasses}
          change={5.2}
          icon={Calendar}
          color="blue"
        />
        <MetricCard
          title="Active Teachers"
          value={analyticsData.dailyStats?.activeTeachers}
          change={2.1}
          icon={Users}
          color="green"
        />
        <MetricCard
          title="Room Efficiency"
          value={`${analyticsData.dailyStats?.efficiency}%`}
          change={3.8}
          icon={MapPin}
          color="purple"
        />
        <MetricCard
          title="Satisfaction"
          value={`${analyticsData.dailyStats?.satisfaction}%`}
          change={1.5}
          icon={CheckCircle}
          color="yellow"
        />
      </div>

      {/* Main Analytics Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {renderTeacherWorkload()}
        {renderRoomUtilization()}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {renderSubjectDistribution()}
        {renderWeeklyTrends()}
      </div>

      {/* Free Slots Analysis */}
      <div className="mb-6">
        {renderFreeSlots()}
      </div>

      {/* Quick Insights */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Insights & Recommendations</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="p-4 bg-green-50 rounded-lg border border-green-200">
            <div className="flex items-center mb-2">
              <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
              <h4 className="font-medium text-green-900">Optimal Performance</h4>
            </div>
            <p className="text-sm text-green-800">Prof. Michael Chen and Prof. Lisa Brown have excellent efficiency ratings (92% and 95%).</p>
          </div>

          <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
            <div className="flex items-center mb-2">
              <AlertCircle className="w-5 h-5 text-yellow-600 mr-2" />
              <h4 className="font-medium text-yellow-900">Attention Needed</h4>
            </div>
            <p className="text-sm text-yellow-800">Ms. Emily Davis has high workload (30 hours) with lower efficiency (78%). Consider redistribution.</p>
          </div>

          <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
            <div className="flex items-center mb-2">
              <TrendingUp className="w-5 h-5 text-blue-600 mr-2" />
              <h4 className="font-medium text-blue-900">Growth Opportunity</h4>
            </div>
            <p className="text-sm text-blue-800">Auditorium is underutilized (45%). Consider scheduling assemblies or large classes.</p>
          </div>
        </div>

        <div className="mt-6 p-4 bg-gray-50 rounded-lg">
          <h4 className="font-medium text-gray-900 mb-2">AI Recommendations</h4>
          <ul className="text-sm text-gray-700 space-y-1">
            <li>• Redistribute 2 classes from Ms. Emily Davis to Prof. Lisa Brown to balance workload</li>
            <li>• Schedule Computer Science lab sessions in underutilized time slots</li>
            <li>• Consider using Auditorium for combined Mathematics lectures</li>
            <li>• Optimize Friday scheduling to reduce 18 free slots</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Analytics;