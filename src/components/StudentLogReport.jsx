import React from 'react';

export const StudentLogReport = React.forwardRef(({ 
  studentInfo, 
  parentInfo, 
  attendances, 
  attendanceStats, 
  scores, 
  generalRemarks 
}, ref) => {
  const { 
    totalAttendanceRecords, 
    presentCount, 
    absentCount, 
    lateCount, 
    excusedCount, 
    attendanceRate 
  } = attendanceStats;

  const totalMarks = scores.reduce((sum, s) => sum + Number(s.marks || 0), 0);
  const meanGrade = scores.length ? (totalMarks / scores.length).toFixed(2) : '0.00';

  return (
    <div style={{ display: 'none' }}>
      <div ref={ref} className="pdf-container p-5">
        {/* Document Header */}
        <div className="d-flex justify-content-between align-items-center border-bottom pb-3 mb-4">
          <div>
            <h2 className="fw-bold text-uppercase text-primary mb-1">Academic & Student Profile Log</h2>
            <p className="text-muted mb-0 small">Official Student Report Card & Comprehensive Record</p>
          </div>
          <div className="text-end">
            <span className="badge bg-dark fs-6 px-3 py-2">ID: #{studentInfo?.id || 'N/A'}</span>
            <p className="text-muted small mt-1 mb-0">Date: {new Date().toLocaleDateString()}</p>
          </div>
        </div>

        {/* Section 1: Student & Parent Profile Information */}
        <div className="card mb-4 border-1 shadow-none">
          <div className="card-header bg-light border-bottom fw-bold text-uppercase text-secondary small">
            1. Personal & Guardian Details
          </div>
          <div className="card-body">
            <div className="row g-3 small">
              <div className="col-6"><strong>Student Name:</strong> {studentInfo?.name || 'N/A'}</div>
              <div className="col-6"><strong>Class / Stream:</strong> {studentInfo?.clasData?.clas || 'N/A'}</div>
              <div className="col-6"><strong>Grade Band:</strong> {studentInfo?.gradeData?.gradename || 'N/A'}</div>
              <div className="col-6"><strong>Gender:</strong> {studentInfo?.gender || 'N/A'}</div>
              <div className="col-6"><strong>Age:</strong> {studentInfo?.age || 'N/A'}</div>
              <div className="col-6"><strong>Term:</strong> {studentInfo?.term || 'N/A'}</div>
              
              <div className="col-12"><hr className="my-1 text-muted" /></div>

              <div className="col-6"><strong>Parent/Guardian Name:</strong> {parentInfo?.username || 'N/A'}</div>
              <div className="col-6"><strong>Relationship:</strong> {parentInfo?.relationshiptostudent || 'N/A'}</div>
              <div className="col-6"><strong>Contact Phone:</strong> {parentInfo?.phone || 'N/A'}</div>
              <div className="col-6"><strong>Contact Email:</strong> {parentInfo?.email || 'N/A'}</div>
              <div className="col-12"><strong>Address:</strong> {parentInfo?.address || 'N/A'}</div>
            </div>
          </div>
        </div>

        {/* Section 2: Attendance Summary */}
        <div className="card mb-4 border-1 shadow-none">
          <div className="card-header bg-light border-bottom fw-bold text-uppercase text-secondary small">
            2. Attendance Record
          </div>
          <div className="card-body">
            <div className="row text-center mb-3">
              <div className="col">
                <div className="p-2 border rounded bg-light">
                  <span className="d-block text-muted extra-small">Total Days</span>
                  <strong className="fs-6">{totalAttendanceRecords}</strong>
                </div>
              </div>
              <div className="col">
                <div className="p-2 border rounded bg-light text-success">
                  <span className="d-block text-muted extra-small">Present</span>
                  <strong className="fs-6">{presentCount}</strong>
                </div>
              </div>
              <div className="col">
                <div className="p-2 border rounded bg-light text-danger">
                  <span className="d-block text-muted extra-small">Absent</span>
                  <strong className="fs-6">{absentCount}</strong>
                </div>
              </div>
              <div className="col">
                <div className="p-2 border rounded bg-light text-warning">
                  <span className="d-block text-muted extra-small">Late</span>
                  <strong className="fs-6">{lateCount}</strong>
                </div>
              </div>
              <div className="col">
                <div className="p-2 border rounded bg-light text-info">
                  <span className="d-block text-muted extra-small">Excused</span>
                  <strong className="fs-6">{excusedCount}</strong>
                </div>
              </div>
              <div className="col">
                <div className="p-2 border rounded bg-light text-primary">
                  <span className="d-block text-muted extra-small">Rate</span>
                  <strong className="fs-6">{attendanceRate}%</strong>
                </div>
              </div>
            </div>

            <table className="table table-bordered table-sm align-middle small mb-0">
              <thead className="table-light">
                <tr>
                  <th>Date</th>
                  <th>Status</th>
                  <th>Remarks</th>
                </tr>
              </thead>
              <tbody>
                {attendances.length > 0 ? (
                  attendances.slice(0, 5).map((att) => (
                    <tr key={att.id}>
                      <td>{att.day || new Date(att.createdAt).toLocaleDateString()}</td>
                      <td>{att.attendance}</td>
                      <td>{att.remarks || 'N/A'}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="3" className="text-center text-muted">No attendance entries recorded.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Section 3: Subject Performance Breakdown */}
        <div className="card mb-4 border-1 shadow-none">
          <div className="card-header bg-light border-bottom d-flex justify-content-between align-items-center fw-bold text-uppercase text-secondary small">
            <span>3. Academic Performance</span>
            <span>Mean Grade: <span className="badge bg-secondary">{meanGrade}</span></span>
          </div>
          <div className="card-body p-0">
            <table className="table table-bordered table-striped table-sm align-middle mb-0 small">
              <thead className="table-light">
                <tr>
                  <th>#</th>
                  <th>Subject</th>
                  <th>Class</th>
                  <th>Grade</th>
                  <th>Marks</th>
                  <th>Teacher's Remarks</th>
                </tr>
              </thead>
              <tbody>
                {scores.length > 0 ? (
                  scores.map((s, i) => (
                    <tr key={s.id || i}>
                      <td>{i + 1}</td>
                      <td>{s.subjectData?.subjectname || 'N/A'}</td>
                      <td>{s.clasData?.clas || 'N/A'}</td>
                      <td>{s.gradeData?.gradename || 'N/A'}</td>
                      <td>{s.marks}</td>
                      <td>{s.remarks || 'N/A'}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="text-center text-muted">No subject scores recorded.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Section 4: General Remarks & Official Signatures */}
        <div className="card border-1 shadow-none mb-4">
          <div className="card-header bg-light border-bottom fw-bold text-uppercase text-secondary small">
            4. Official / Headteacher Remarks
          </div>
          <div className="card-body">
            <p className="small mb-0" style={{ minHeight: '60px' }}>
              {generalRemarks || 'No general remarks provided.'}
            </p>
          </div>
        </div>

        {/* Signatures Footer */}
        <div className="row mt-5 pt-4 text-center small">
          <div className="col-6">
            <div className="border-top border-dark pt-2 mx-4">
              <strong>Class Teacher's Signature</strong>
            </div>
          </div>
          <div className="col-6">
            <div className="border-top border-dark pt-2 mx-4">
              <strong>Principal / Stamp</strong>
            </div>
          </div>
        </div>
      </div>

      {/* Print CSS Fixes */}
      <style>{`
        @media print {
          @page {
            size: A4 portrait;
            margin: 15mm;
          }
          body {
            background-color: #fff !important;
            font-family: Arial, sans-serif;
          }
          .pdf-container {
            display: block !important;
            width: 100% !important;
          }
          .extra-small {
            font-size: 10px;
          }
        }
      `}</style>
    </div>
  );
});

StudentLogReport.displayName = 'StudentLogReport';