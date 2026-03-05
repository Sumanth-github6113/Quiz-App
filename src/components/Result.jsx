import React, { useState, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

const Result = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const reportRef = useRef();
  const [reviewIndex, setReviewIndex] = useState(0);

  if (!location.state || !location.state.history) {
    return (
      <div className="min-vh-100 d-flex align-items-center justify-content-center bg-dark text-white">
        <button className="btn btn-primary" onClick={() => navigate('/')}>Return to Home</button>
      </div>
    );
  }

  const { userName, topic, score, history } = location.state;
  const currentReview = history[reviewIndex];

  const downloadPDF = async () => {
    const element = reportRef.current;
    const canvas = await html2canvas(element, { scale: 2 });
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
    pdf.save(`${userName}_${topic}_Report.pdf`);
  };

  return (
    <div className="result-page min-vh-100 py-5" style={{ backgroundColor: '#0f172a' }}>
      <div className="container" ref={reportRef}>
        <div className="row justify-content-center">
          <div className="col-lg-8">
            
            {/* SCORE SUMMARY CARD */}
            <div className="card shadow-lg p-5 rounded-4 text-center mb-5 border-0 text-white" style={{ backgroundColor: '#1e293b' }}>
              <h1 className="fw-bold text-info mb-2">Quiz Results</h1>
              <p className="opacity-75">Candidate: {userName} | Topic: {topic}</p>
              <div className="display-2 fw-bold my-3">{score} <span className="fs-3 opacity-50">/ {history.length}</span></div>
              <div className="d-flex justify-content-center gap-3">
                <button onClick={downloadPDF} className="btn btn-outline-info rounded-pill px-4">Download PDF</button>
                <button onClick={() => navigate('/')} className="btn btn-info rounded-pill px-4">Home</button>
              </div>
            </div>

            {/* REVIEW SECTION - DARK THEME FIX */}
            <div className="review-area">
              <div className="d-flex justify-content-between mb-3 align-items-center text-white">
                <h4 className="fw-bold mb-0">Analysis</h4>
                <span className="badge bg-info text-dark rounded-pill px-3">Question {reviewIndex + 1} of {history.length}</span>
              </div>

              {/* Main Review Card (Now Dark) */}
              <div className="card shadow-lg p-4 rounded-4 border-0 mb-4" style={{ backgroundColor: '#1e293b', color: '#ffffff' }}>
                <h5 className="mb-4 fw-bold" style={{ lineHeight: '1.6', borderBottom: '1px solid #334155', paddingBottom: '15px' }}>
                  {currentReview.question}
                </h5>
                
                <div className="options-review">
                  {currentReview.options.map((opt, idx) => {
                    let background = "#334155"; // Default dark gray for non-selected options
                    let border = "1px solid #475569";
                    let textColor = "#f8fafc";
                    let icon = null;

                    // If it's the Correct Answer
                    if (opt === currentReview.correctAnswer) {
                      background = "#065f46"; // Dark Green
                      border = "1px solid #10b981";
                      icon = <i className="bi bi-check-circle-fill me-2 text-white"></i>;
                    } 
                    // If the user selected this and it was WRONG
                    else if (opt === currentReview.userSelection && !currentReview.isCorrect) {
                      background = "#991b1b"; // Dark Red
                      border = "1px solid #ef4444";
                      icon = <i className="bi bi-x-circle-fill me-2 text-white"></i>;
                    }

                    return (
                      <div key={idx} className="p-3 rounded-3 d-flex align-items-center mb-2" 
                           style={{ backgroundColor: background, border: border, color: textColor, transition: '0.3s' }}>
                        {icon}
                        <span className="flex-grow-1">{opt}</span>
                        {opt === currentReview.userSelection && (
                          <span className="badge bg-white text-dark ms-2" style={{ fontSize: '0.6rem' }}>YOUR CHOICE</span>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* AI Explanation Box */}
                <div className="mt-4 p-3 rounded-3" style={{ backgroundColor: '#0f172a', borderLeft: '4px solid #38bdf8' }}>
                  <span className="fw-bold d-block mb-1 text-info small text-uppercase">AI Explanation:</span>
                  <p className="small mb-0 opacity-90">{currentReview.explanation}</p>
                </div>

                {/* Navigation */}
                <div className="mt-4 pt-3 border-top border-secondary d-flex justify-content-between">
                  <button className="btn btn-sm btn-outline-light rounded-pill px-4" 
                          disabled={reviewIndex === 0} 
                          onClick={() => setReviewIndex(prev => prev - 1)}>
                    Previous
                  </button>
                  <button className="btn btn-info btn-sm rounded-pill px-4 fw-bold" 
                          onClick={() => reviewIndex < history.length - 1 ? setReviewIndex(prev => prev + 1) : navigate('/')}>
                    {reviewIndex < history.length - 1 ? 'Next' : 'Finish'}
                  </button>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Result;