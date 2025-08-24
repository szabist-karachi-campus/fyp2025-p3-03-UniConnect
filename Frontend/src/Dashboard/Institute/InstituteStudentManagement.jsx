import React, { useState } from 'react';
import { FaSearch, FaEdit, FaCheck, FaBan, FaTrash, FaGraduationCap, FaUserGraduate } from 'react-icons/fa';

// Mock data for students
const initialStudents = [
  { id: 1, name: 'John Doe', email: 'john@example.com', course: 'Computer Science', year: '3rd', status: 'active' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', course: 'Business Administration', year: '2nd', status: 'active' },
  { id: 3, name: 'Mike Johnson', email: 'mike@example.com', course: 'Electrical Engineering', year: '4th', status: 'active' },
  { id: 4, name: 'Emily Brown', email: 'emily@example.com', course: 'Psychology', year: '1st', status: 'inactive' },
  { id: 5, name: 'Alex Wilson', email: 'alex@example.com', course: 'Data Science', year: '2nd', status: 'active' },
];

const InstituteStudentManagement = () => {
  const [students, setStudents] = useState(initialStudents);
  const [searchTerm, setSearchTerm] = useState('');
  const [editingStudent, setEditingStudent] = useState(null);

  const filteredStudents = students.filter(student =>
    student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.course.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleEdit = (student) => {
    setEditingStudent({ ...student });
  };

  const handleSave = () => {
    setStudents(students.map(stud => 
      stud.id === editingStudent.id ? editingStudent : stud
    ));
    setEditingStudent(null);
  };

  const handleCancel = () => {
    setEditingStudent(null);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEditingStudent(prev => ({ ...prev, [name]: value }));
  };

  const handleStatusChange = (id, newStatus) => {
    setStudents(students.map(stud => 
      stud.id === id ? { ...stud, status: newStatus } : stud
    ));
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to remove this student from your institute?')) {
      setStudents(students.filter(stud => stud.id !== id));
    }
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4 flex items-center">
        <FaUserGraduate className="mr-2" />
        Student Management
      </h1>
      <div className="mb-4 relative">
        <input
          type="text"
          placeholder="Search students..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full p-2 pl-10 border rounded-md"
        />
        <FaSearch className="absolute left-3 top-3 text-gray-400" />
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white">
          <thead>
            <tr className="bg-gray-200 text-gray-600 uppercase text-sm leading-normal">
              <th className="py-3 px-6 text-left">Name</th>
              <th className="py-3 px-6 text-left">Email</th>
              <th className="py-3 px-6 text-left">Course</th>
              <th className="py-3 px-6 text-left">Year</th>
              <th className="py-3 px-6 text-left">Status</th>
              <th className="py-3 px-6 text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="text-gray-600 text-sm font-light">
            {filteredStudents.map(student => (
              <tr key={student.id} className="border-b border-gray-200 hover:bg-gray-100">
                <td className="py-3 px-6 text-left whitespace-nowrap">
                  {editingStudent && editingStudent.id === student.id ? (
                    <input
                      type="text"
                      name="name"
                      value={editingStudent.name}
                      onChange={handleInputChange}
                      className="border rounded px-2 py-1 w-full"
                    />
                  ) : (
                    <div className="flex items-center">
                      <FaGraduationCap className="mr-2" />
                      <span>{student.name}</span>
                    </div>
                  )}
                </td>
                <td className="py-3 px-6 text-left">
                  {editingStudent && editingStudent.id === student.id ? (
                    <input
                      type="email"
                      name="email"
                      value={editingStudent.email}
                      onChange={handleInputChange}
                      className="border rounded px-2 py-1 w-full"
                    />
                  ) : (
                    student.email
                  )}
                </td>
                <td className="py-3 px-6 text-left">
                  {editingStudent && editingStudent.id === student.id ? (
                    <input
                      type="text"
                      name="course"
                      value={editingStudent.course}
                      onChange={handleInputChange}
                      className="border rounded px-2 py-1 w-full"
                    />
                  ) : (
                    student.course
                  )}
                </td>
                <td className="py-3 px-6 text-left">
                  {editingStudent && editingStudent.id === student.id ? (
                    <select
                      name="year"
                      value={editingStudent.year}
                      onChange={handleInputChange}
                      className="border rounded px-2 py-1 w-full"
                    >
                      <option value="1st">1st</option>
                      <option value="2nd">2nd</option>
                      <option value="3rd">3rd</option>
                      <option value="4th">4th</option>
                    </select>
                  ) : (
                    student.year
                  )}
                </td>
                <td className="py-3 px-6 text-left">
                  <span className={`py-1 px-3 rounded-full text-xs ${
                    student.status === 'active' ? 'bg-green-200 text-green-600' : 'bg-red-200 text-red-600'
                  }`}>
                    {student.status}
                  </span>
                </td>
                <td className="py-3 px-6 text-center flex justify-center items-center">
                  {editingStudent && editingStudent.id === student.id ? (
                    <>
                      <button onClick={handleSave} className="text-green-500 hover:text-green-700 mx-1">
                        <FaCheck />
                      </button>
                      <button onClick={handleCancel} className="text-red-500 hover:text-red-700 mx-1">
                        <FaBan />
                      </button>
                    </>
                  ) : (
                    <>
                      <button onClick={() => handleEdit(student)} className="text-blue-500 hover:text-blue-700 mx-1">
                        <FaEdit />
                      </button>
                      <button onClick={() => handleStatusChange(student.id, student.status === 'active' ? 'inactive' : 'active')} className="text-yellow-500 hover:text-yellow-700 mx-1">
                        {student.status === 'active' ? <FaBan /> : <FaCheck />}
                      </button>
                      <button onClick={() => handleDelete(student.id)} className="text-red-500 hover:text-red-700 mx-1">
                        <FaTrash />
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default InstituteStudentManagement;

