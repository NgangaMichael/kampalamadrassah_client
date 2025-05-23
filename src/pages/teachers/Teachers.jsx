// src/pages/Teachers/Teachers.jsx
import { useState } from 'react';
import './Teachers.css';

// Mock teacher data
const initialTeachers = [
  { id: 101, name: 'Dr. Sarah Johnson', department: 'Mathematics', email: 'sarah.j@school.com', classes: ['9A Math', '10B Math', '12A Calculus'] },
  { id: 102, name: 'Prof. Robert Smith', department: 'Science', email: 'robert.s@school.com', classes: ['11A Physics', '12B Chemistry'] },
  { id: 103, name: 'Ms. Emily Davis', department: 'English', email: 'emily.d@school.com', classes: ['9C English', '10A Literature'] },
  { id: 104, name: 'Mr. David Wilson', department: 'History', email: 'david.w@school.com', classes: ['10C History', '11B Geography'] },
  { id: 105, name: 'Prof. Michelle Lee', department: 'Computer Science', email: 'michelle.l@school.com', classes: ['11A Programming', '12A Networks'] },
];

function Teachers() {
  const [teachers, setTeachers] = useState(initialTeachers);
  const [selectedTeacher, setSelectedTeacher] = useState(null);
  
  const handleCardClick = (teacher) => {
    setSelectedTeacher(teacher);
  };
  
  const closeDetail = () => {
    setSelectedTeacher(null);
  };
  
  return (
    <div className="teachers-container">
      <div className="page-header">
        <h1>Teachers</h1>
        <p>Faculty members and their departments</p>
      </div>
      
      <div className="teachers-grid">
        {teachers.map(teacher => (
          <div 
            key={teacher.id} 
            className="teacher-card"
            onClick={() => handleCardClick(teacher)}
          >
            <div className="teacher-avatar">{teacher.name.charAt(0)}</div>
            <h3 className="teacher-name">{teacher.name}</h3>
            <div className="teacher-department">{teacher.department}</div>
            <div className="teacher-email">{teacher.email}</div>
            <div className="teacher-classes">
              <span className="class-count">{teacher.classes.length} Classes</span>
            </div>
          </div>
        ))}
      </div>
      
      {selectedTeacher && (
        <div className="teacher-detail-overlay">
          <div className="teacher-detail">
            <button className="close-button" onClick={closeDetail}>×</button>
            
            <div className="teacher-header">
              <div className="teacher-avatar large">{selectedTeacher.name.charAt(0)}</div>
              <div className="teacher-info">
                <h2>{selectedTeacher.name}</h2>
                <p className="department">{selectedTeacher.department}</p>
              </div>
            </div>
            
            <div className="teacher-contact">
              <div className="contact-item">
                <span className="label">Email:</span>
                <span className="value">{selectedTeacher.email}</span>
              </div>
              <div className="contact-item">
                <span className="label">ID:</span>
                <span className="value">{selectedTeacher.id}</span>
              </div>
            </div>
            
            <div className="teacher-classes-detail">
              <h3>Classes</h3>
              <ul className="classes-list">
                {selectedTeacher.classes.map((className, index) => (
                  <li key={index} className="class-item">{className}</li>
                ))}
              </ul>
            </div>
            
            <div className="action-buttons">
              <button className="action-button edit-profile">Edit Profile</button>
              <button className="action-button view-schedule">View Schedule</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Teachers;