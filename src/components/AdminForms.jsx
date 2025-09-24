import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Save, X, Users, BookOpen, MapPin, GraduationCap } from 'lucide-react';

const AdminForms = () => {
  // State management for all entities
  const [activeTab, setActiveTab] = useState('teachers');
  const [teachers, setTeachers] = useState([]);
  const [classes, setClasses] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [rooms, setRooms] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({});

  // Sample data initialization
  useEffect(() => {
    setTeachers([
      { id: 1, name: 'Dr. Sarah Johnson', email: 'sarah@school.edu', subjects: ['Mathematics', 'Physics'], phone: '+1234567890' },
      { id: 2, name: 'Prof. Michael Chen', email: 'michael@school.edu', subjects: ['Computer Science'], phone: '+1234567891' }
    ]);
    setClasses([
      { id: 1, name: 'Grade 10A', strength: 30, classTeacher: 'Dr. Sarah Johnson' },
      { id: 2, name: 'Grade 11B', strength: 28, classTeacher: 'Prof. Michael Chen' }
    ]);
    setSubjects([
      { id: 1, name: 'Mathematics', code: 'MATH101', hoursPerWeek: 5, teacher: 'Dr. Sarah Johnson' },
      { id: 2, name: 'Computer Science', code: 'CS101', hoursPerWeek: 4, teacher: 'Prof. Michael Chen' }
    ]);
    setRooms([
      { id: 1, name: 'Room A101', capacity: 35, type: 'Classroom', equipment: 'Projector, Whiteboard' },
      { id: 2, name: 'Lab B201', capacity: 25, type: 'Computer Lab', equipment: 'Computers, Projector' }
    ]);
  }, []);

  const tabs = [
    { id: 'teachers', label: 'Teachers', icon: Users, color: 'blue' },
    { id: 'classes', label: 'Classes', icon: GraduationCap, color: 'green' },
    { id: 'subjects', label: 'Subjects', icon: BookOpen, color: 'purple' },
    { id: 'rooms', label: 'Rooms', icon: MapPin, color: 'orange' }
  ];

  const getCurrentData = () => {
    switch (activeTab) {
      case 'teachers': return teachers;
      case 'classes': return classes;
      case 'subjects': return subjects;
      case 'rooms': return rooms;
      default: return [];
    }
  };

  const getEmptyFormData = () => {
    switch (activeTab) {
      case 'teachers':
        return { name: '', email: '', subjects: [], phone: '' };
      case 'classes':
        return { name: '', strength: '', classTeacher: '' };
      case 'subjects':
        return { name: '', code: '', hoursPerWeek: '', teacher: '' };
      case 'rooms':
        return { name: '', capacity: '', type: 'Classroom', equipment: '' };
      default:
        return {};
    }
  };

  const handleAdd = () => {
    setEditingItem(null);
    setFormData(getEmptyFormData());
    setIsModalOpen(true);
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setFormData({ ...item });
    setIsModalOpen(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      const updateFunction = {
        teachers: setTeachers,
        classes: setClasses,
        subjects: setSubjects,
        rooms: setRooms
      }[activeTab];
      
      updateFunction(prev => prev.filter(item => item.id !== id));
    }
  };

  const handleSave = () => {
    const updateFunction = {
      teachers: setTeachers,
      classes: setClasses,
      subjects: setSubjects,
      rooms: setRooms
    }[activeTab];

    if (editingItem) {
      // Update existing item
      updateFunction(prev => prev.map(item => 
        item.id === editingItem.id ? { ...formData, id: editingItem.id } : item
      ));
    } else {
      // Add new item
      const newId = Math.max(...getCurrentData().map(item => item.id), 0) + 1;
      updateFunction(prev => [...prev, { ...formData, id: newId }]);
    }

    setIsModalOpen(false);
    setFormData({});
  };

  const renderFormFields = () => {
    switch (activeTab) {
      case 'teachers':
        return (
          <>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                <input
                  type="text"
                  value={formData.name || ''}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter teacher name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                <input
                  type="email"
                  value={formData.email || ''}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter email address"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                <input
                  type="tel"
                  value={formData.phone || ''}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter phone number"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Subjects (comma-separated)</label>
                <input
                  type="text"
                  value={Array.isArray(formData.subjects) ? formData.subjects.join(', ') : formData.subjects || ''}
                  onChange={(e) => setFormData({ ...formData, subjects: e.target.value.split(', ').filter(s => s.trim()) })}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Mathematics, Physics, etc."
                />
              </div>
            </div>
          </>
        );

      case 'classes':
        return (
          <>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Class Name</label>
                <input
                  type="text"
                  value={formData.name || ''}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  placeholder="Grade 10A, Grade 11B, etc."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Strength</label>
                <input
                  type="number"
                  value={formData.strength || ''}
                  onChange={(e) => setFormData({ ...formData, strength: parseInt(e.target.value) })}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  placeholder="Number of students"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Class Teacher</label>
              <select
                value={formData.classTeacher || ''}
                onChange={(e) => setFormData({ ...formData, classTeacher: e.target.value })}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              >
                <option value="">Select a teacher</option>
                {teachers.map(teacher => (
                  <option key={teacher.id} value={teacher.name}>{teacher.name}</option>
                ))}
              </select>
            </div>
          </>
        );

      case 'subjects':
        return (
          <>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Subject Name</label>
                <input
                  type="text"
                  value={formData.name || ''}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="Mathematics, Physics, etc."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Subject Code</label>
                <input
                  type="text"
                  value={formData.code || ''}
                  onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="MATH101, PHY101, etc."
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Hours per Week</label>
                <input
                  type="number"
                  value={formData.hoursPerWeek || ''}
                  onChange={(e) => setFormData({ ...formData, hoursPerWeek: parseInt(e.target.value) })}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="5"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Assigned Teacher</label>
                <select
                  value={formData.teacher || ''}
                  onChange={(e) => setFormData({ ...formData, teacher: e.target.value })}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                >
                  <option value="">Select a teacher</option>
                  {teachers.map(teacher => (
                    <option key={teacher.id} value={teacher.name}>{teacher.name}</option>
                  ))}
                </select>
              </div>
            </div>
          </>
        );

      case 'rooms':
        return (
          <>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Room Name</label>
                <input
                  type="text"
                  value={formData.name || ''}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="Room A101, Lab B201, etc."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Capacity</label>
                <input
                  type="number"
                  value={formData.capacity || ''}
                  onChange={(e) => setFormData({ ...formData, capacity: parseInt(e.target.value) })}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="35"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Room Type</label>
                <select
                  value={formData.type || 'Classroom'}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                >
                  <option value="Classroom">Classroom</option>
                  <option value="Computer Lab">Computer Lab</option>
                  <option value="Science Lab">Science Lab</option>
                  <option value="Auditorium">Auditorium</option>
                  <option value="Library">Library</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Equipment</label>
                <input
                  type="text"
                  value={formData.equipment || ''}
                  onChange={(e) => setFormData({ ...formData, equipment: e.target.value })}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="Projector, Whiteboard, Computers, etc."
                />
              </div>
            </div>
          </>
        );

      default:
        return null;
    }
  };

  const renderTable = () => {
    const data = getCurrentData();
    const currentTab = tabs.find(tab => tab.id === activeTab);

    if (data.length === 0) {
      return (
        <div className="text-center py-12">
          <div className={`w-16 h-16 bg-${currentTab.color}-100 rounded-full flex items-center justify-center mx-auto mb-4`}>
            <currentTab.icon className={`w-8 h-8 text-${currentTab.color}-500`} />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No {currentTab.label} Found</h3>
          <p className="text-gray-600 mb-6">Get started by adding your first {activeTab.slice(0, -1)}</p>
          <button
            onClick={handleAdd}
            className={`px-6 py-3 bg-${currentTab.color}-500 hover:bg-${currentTab.color}-600 text-white rounded-lg font-medium transition-colors`}
          >
            <Plus className="w-4 h-4 inline-block mr-2" />
            Add {currentTab.label.slice(0, -1)}
          </button>
        </div>
      );
    }

    return (
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white">
          <thead className="bg-gray-50">
            <tr>
              {activeTab === 'teachers' && (
                <>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Subjects</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Phone</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </>
              )}
              {activeTab === 'classes' && (
                <>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Class Name</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Strength</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Class Teacher</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </>
              )}
              {activeTab === 'subjects' && (
                <>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Subject</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Code</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Hours/Week</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Teacher</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </>
              )}
              {activeTab === 'rooms' && (
                <>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Room Name</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Capacity</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Equipment</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </>
              )}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {data.map((item) => (
              <tr key={item.id} className="hover:bg-gray-50">
                {activeTab === 'teachers' && (
                  <>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{item.name}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item.email}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {Array.isArray(item.subjects) ? item.subjects.join(', ') : item.subjects}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item.phone}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <button
                        onClick={() => handleEdit(item)}
                        className="text-blue-600 hover:text-blue-900 mr-3"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(item.id)}
                        className="text-red-600 hover:text-red-900"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </>
                )}
                {activeTab === 'classes' && (
                  <>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{item.name}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item.strength}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item.classTeacher}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <button
                        onClick={() => handleEdit(item)}
                        className="text-green-600 hover:text-green-900 mr-3"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(item.id)}
                        className="text-red-600 hover:text-red-900"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </>
                )}
                {activeTab === 'subjects' && (
                  <>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{item.name}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item.code}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item.hoursPerWeek}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item.teacher}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <button
                        onClick={() => handleEdit(item)}
                        className="text-purple-600 hover:text-purple-900 mr-3"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(item.id)}
                        className="text-red-600 hover:text-red-900"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </>
                )}
                {activeTab === 'rooms' && (
                  <>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{item.name}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      <span className="px-2 py-1 text-xs font-medium bg-gray-100 text-gray-800 rounded-full">
                        {item.type}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item.capacity}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item.equipment}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <button
                        onClick={() => handleEdit(item)}
                        className="text-orange-600 hover:text-orange-900 mr-3"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(item.id)}
                        className="text-red-600 hover:text-red-900"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  };

  const currentTab = tabs.find(tab => tab.id === activeTab);

  return (
    <div className="max-w-7xl mx-auto p-6 bg-white">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Admin Management</h1>
        <p className="text-gray-600">Manage teachers, classes, subjects, and rooms</p>
      </div>

      {/* Tabs */}
      <div className="flex space-x-1 mb-6 bg-gray-100 p-1 rounded-lg">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center px-4 py-2 rounded-md font-medium transition-colors ${
              activeTab === tab.id
                ? `bg-${tab.color}-500 text-white shadow-md`
                : 'text-gray-600 hover:text-gray-900 hover:bg-white'
            }`}
          >
            <tab.icon className="w-4 h-4 mr-2" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Add Button */}
      {getCurrentData().length > 0 && (
        <div className="mb-6 flex justify-between items-center">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">
              {currentTab.label} ({getCurrentData().length})
            </h2>
          </div>
          <button
            onClick={handleAdd}
            className={`px-4 py-2 bg-${currentTab.color}-500 hover:bg-${currentTab.color}-600 text-white rounded-lg font-medium transition-colors flex items-center`}
          >
            <Plus className="w-4 h-4 mr-2" />
            Add {currentTab.label.slice(0, -1)}
          </button>
        </div>
      )}

      {/* Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        {renderTable()}
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-900">
                  {editingItem ? 'Edit' : 'Add'} {currentTab.label.slice(0, -1)}
                </h3>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4">
                {renderFormFields()}
              </div>

              <div className="flex justify-end space-x-3 mt-6 pt-6 border-t">
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  className={`px-4 py-2 bg-${currentTab.color}-500 hover:bg-${currentTab.color}-600 text-white rounded-lg transition-colors flex items-center`}
                >
                  <Save className="w-4 h-4 mr-2" />
                  {editingItem ? 'Update' : 'Save'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminForms;