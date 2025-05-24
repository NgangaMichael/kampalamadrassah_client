// src/pages/Dashboard/Dashboard.jsx
import './Dashboard.css';

function Dashboard() {
  return (
    <div className="dashboard-wrapper">
        <div className='row'>
          <div className='col-12'>
            <h6 className='text-muted'>Navigate the future of Education</h6>
          </div>
          <div className='col-md-4'>
            <div className="card card1">
              <div className="card-body">
                <h6 className="card-title text-muted">Students</h6>
                <div className=''>
                  <i className="fa-solid fa-graduation-cap float-end fa-2x"></i>
                  <h2 className="card-title">354</h2>
                </div>
              </div>
            </div>
          </div>
          <div className='col-md-4'>
            <div className="card card2">
              <div className="card-body">
                <h6 className="card-title text-muted">Teachers</h6>
                <div className=''>
                  <i className="fa-solid fa-chalkboard-user float-end fa-2x"></i>
                  <h2 className="card-title">13</h2>
                </div>
              </div>
            </div>
          </div>
          <div className='col-md-4'>
            <div className="card card3">
              <div className="card-body">
                <h6 className="card-title text-muted">Classes</h6>
                <div className=''>
                  <i className="fa-solid fa-door-open float-end fa-2x"></i>
                  <h2 className="card-title">9</h2>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* *********************************************  */}

        <div className='row mt-4'>
          <div className='col-md-6'>
            <div className="card card2">
              <div className="card-body">
                <h6 className="card-title text-muted">Students</h6>
                <div className=''>
                  <i className="fa-solid fa-graduation-cap float-end fa-2x"></i>
                  <h2 className="card-title">354</h2>
                </div>
              </div>
            </div>
          </div>
          <div className='col-md-3'>
            <div className="card card2">
              <div className="card-body">
                <h6 className="card-title text-muted">Teachers</h6>
                <div className=''>
                  <i className="fa-solid fa-chalkboard-user float-end fa-2x"></i>
                  <h2 className="card-title">13</h2>
                </div>
              </div>
            </div>
          </div>
          <div className='col-md-3'>
            <div className="card card2">
              <div className="card-body">
                <h6 className="card-title text-muted">Classes</h6>
                <div className=''>
                  <i className="fa-solid fa-door-open float-end fa-2x"></i>
                  <h2 className="card-title">9</h2>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ***************************************************  */}
        <div className='row mt-4'>
          <div className='col-md-6'>
            <div className="card card2">
              <div className="card-body">
                <h6 className="card-title text-muted">Start Students</h6>
                <div className=''>
                  <i className="fa-solid fa-chalkboard-user float-end fa-2x"></i>
                  <h2 className="card-title">13</h2>
                </div>
              </div>
            </div>
          </div>
          <div className='col-md-6'>
            <div className="card card3">
              <div className="card-body">
                <h6 className="card-title text-muted">Best Performers</h6>
                <div className=''>
                  <i className="fa-solid fa-door-open float-end fa-2x"></i>
                  <h2 className="card-title">9</h2>
                </div>
              </div>
            </div>
          </div>
        </div>
    </div>
  );
}

export default Dashboard;