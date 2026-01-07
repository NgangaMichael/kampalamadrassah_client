import React from 'react';

export default function TimetableChart({ timetables, filterClass = '', filterGrade = '', filterTeacher = '', filterDay = '' }) {
  const daysOfWeek = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

  // Filter timetables based on provided filters
  const filtered = timetables.filter(tt =>
    (filterClass ? tt.clas === filterClass : true) &&
    (filterGrade ? tt.grade === filterGrade : true) &&
    (filterTeacher ? tt.teacher === filterTeacher : true) &&
    (filterDay ? tt.day === filterDay : true)
  );

  // Extract unique time slots from filtered timetables
  const timeSlots = Array.from(
    new Set(
      filtered.map(tt => `${tt.starttime} - ${tt.closetime}`)
    )
  ).sort(); // sort to ensure order

  // Create a lookup: timeSlot -> day -> subject info
  const timetableMap = {};
  timeSlots.forEach(slot => {
    timetableMap[slot] = {};
    daysOfWeek.forEach(day => {
      timetableMap[slot][day] = filtered.find(
        t => `${t.starttime} - ${t.closetime}` === slot && t.day === day
      ) || null;
    });
  });

  // Predefined fixed colors per subject
  const fixedSubjectColors = {
    Math: "bg-primary text-white",
    english: "bg-success text-white",
    Science: "bg-warning text-dark",
    history: "bg-danger text-white",
    Geography: "bg-info text-dark",
    Arabic: "bg-secondary text-white",
    Quran: "bg-light text-dark",
    // Add more subjects here as needed
  };

  function getSubjectColor(subject) {
    // Default color if subject not in mapping
    return fixedSubjectColors[subject] || "bg-light text-dark";
  }

  // If no time slots, show empty state
  if (timeSlots.length === 0) {
    return (
      <div className="text-center p-4">
        <p className="text-muted">No timetable entries found for the selected filters.</p>
      </div>
    );
  }

  return (
    <div className="timetable-chart">
      <table className="table table-bordered text-center align-middle">
        <thead className="table-primary">
          <tr>
            <th>Time</th>
            {daysOfWeek.map(day => (
              <th key={day}>{day}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {timeSlots.map(slot => (
            <tr key={slot}>
              <td className="fw-bold table-secondary">{slot}</td>
              {daysOfWeek.map(day => {
                const entry = timetableMap[slot][day];
                return (
                  <td
                    key={day}
                    className={entry ? getSubjectColor(entry.subjectData?.subjectname) : "bg-light"}
                  >
                    {entry ? (
                      <>
                        <div className="fw-bold">{entry.subjectData?.subjectname}</div>
                        <div className="small">{entry.teacher}</div>
                        <div className="small">{entry.subjectData?.clasData?.clas}</div>
                      </>
                    ) : (
                      <span className="text-muted">-</span>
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