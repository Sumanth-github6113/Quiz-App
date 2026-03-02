import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const Result = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // Redirect if someone navigates directly here without playing
  if (!location.state) {
    navigate('/');
    return null;
  }

  const { userName, topic, score } = location.state;

  return (
    <div className="row justify-content-center mt-5">
      <div className="col-md-6 text-center">
        <div className="card shadow-lg p-5 border-success">
          <h1 className="text-success mb-3 fw-bold">Quiz Completed!</h1>
          <h3 className="mb-4">Candidate: <span className="text-info">{userName}</span></h3>
          <h4 className="mb-4">Topic: <span className="text-info">{topic}</span></h4>
          <div className="alert alert-secondary fs-3 fw-bold">
            Score: {score} / 5
          </div>
          <button className="btn btn-primary mt-4 fs-5" onClick={() => navigate('/')}>
            Take Another Quiz
          </button>
        </div>
      </div>
    </div>
  );
};

export default Result;