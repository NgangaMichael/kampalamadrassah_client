// src/config/sidebarConfig.js

export const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: 'fas fa-chart-bar', roles: ['Head Teacher','Deputy Head'] },
  { id: 'students', label: 'Students', icon: 'fas fa-user-graduate', roles: ['Head Teacher','Deputy Head', 'Academic Dean', 'Discipline Master', 'Parent'] },
  { id: 'parents', label: 'Parents', icon: 'fas fa-users', roles: ['Head Teacher','Deputy Head'] },
  { id: 'teachers', label: 'Teachers', icon: 'fas fa-chalkboard-teacher', roles: ['Head Teacher','Deputy Head', 'Academic Dean'] },
  { id: 'subjects', label: 'Subjects', icon: 'fas fa-book', roles: ['Head Teacher','Deputy Head', 'Class Teacher', 'Subject Teacher', 'Academic Dean'] },
  { id: 'timetable', label: 'Timetable', icon: 'fas fa-calendar-alt', roles: ['Head Teacher','Deputy Head', 'Class Teacher', 'Subject Teacher', 'Academic Dean'] },
  { id: 'fees', label: 'Finance', icon: 'fas fa-money-bill-wave', roles: ['Head Teacher','Deputy Head', 'Finance'] },
  { id: 'grade', label: 'Bands', icon: 'fas fa-clipboard-list', roles: ['Head Teacher','Deputy Head', 'Class Teacher', 'Academic Dean'] },
  { id: 'clas', label: 'Class', icon: 'fas fa-school', roles: ['Head Teacher','Deputy Head', 'Class Teacher', 'Academic Dean'] },
  { id: 'scores', label: 'Results', icon: 'fas fa-poll', roles: ['Head Teacher','Deputy Head', 'Class Teacher', 'Subject Teacher', 'Academic Dean', 'Discipline Master'] },
  { id: 'attendance', label: 'Attendance', icon: 'fa-solid fa-list-check', roles: ['Head Teacher','Deputy Head', 'Class Teacher', 'Subject Teacher', 'Academic Dean'] },
  { id: 'communication', label: 'Communication', icon: 'fa-solid fa-walkie-talkie', roles: ['Head Teacher','Deputy Head', 'Class Teacher', 'Subject Teacher', 'Academic Dean', 'Discipline Master', 'Parent'] },
  { id: 'archive', label: 'Archive', icon: 'fa-solid fa-box-archive', roles: ['Head Teacher','Deputy Head'] },
  { id: 'madrasah', label: 'Madrasahs', icon: 'fa-solid fa-mosque', roles: ['Super Admin'] },
  { id: 'settings', label: 'Settings', icon: 'fa-solid fa-gear', roles: ['Head Teacher','Deputy Head'] },
  { id: 'reports', label: 'Reports', icon: 'fa-solid fa-chart-area', roles: ['Head Teacher','Deputy Head'] },
];
