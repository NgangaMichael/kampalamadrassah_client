import React from 'react';

// Utility: Get unique days and sorted time slots
const getUniqueSorted = (timetables, key) => {
  return [...new Set(timetables.map(tt => tt[key]))].sort();
};

export default function TimetableChart({ timetables }) {
  // Define days in desired order
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  // Filter only used days from the list (optional)
  const usedDays = days.filter(day => timetables.some(tt => tt.day === day));

  const timeSlots = getUniqueSorted(timetables, 'starttime');

  // Helper: Find cell by time and day
  const getCell = (day, time) =>
    timetables.find(tt => tt.day === day && tt.starttime === time);

  return (
    <div className="table-responsive">
      <table className="table table-bordered text-center align-middle">
        <thead className="table-light">
          <tr>
            <th>Time</th>
            {usedDays.map(day => (
              <th key={day}>{day}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {timeSlots.map((time, idx) => (
            <tr key={idx}>
              <td>{time}</td>
              {usedDays.map(day => {
                const cell = getCell(day, time);
                return (
                  <td key={day}>
                    {cell ? (
                      <div>
                        <strong>{cell.subject}</strong><br />
                        <small>{cell.teacher}</small><br />
                        <span>{cell.clas} | {cell.grade}</span><br />
                        <small>{cell.starttime} - {cell.closetime}</small>
                      </div>
                    ) : (
                      <span>-</span>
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
}
