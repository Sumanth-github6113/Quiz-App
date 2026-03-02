import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();

  const handleTopicClick = (topic) => {
    navigate(`/?topic=${encodeURIComponent(topic)}`);
  };

  return (
    // We removed 'bg-primary' (which caused the pink color) 
    // and made the nav transparent and absolute so it floats over the background.
    <nav className="navbar navbar-expand-lg w-100 p-3" style={{ background: 'transparent', position: 'absolute', top: 0, zIndex: 100 }}>
      <div className="container-fluid">
        <div className="dropdown">
          {/* Styled the dropdown button to look like a glass circle */}
          <button 
            className="btn dropdown-toggle fs-4 shadow-none border-0 rounded-circle" 
            type="button" 
            id="dropdownMenuButton" 
            data-bs-toggle="dropdown" 
            aria-expanded="false"
            style={{ 
              width: '50px', 
              height: '50px', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              backgroundColor: 'rgba(255, 255, 255, 0.15)', // Glass effect
              backdropFilter: 'blur(5px)',
              color: 'white' 
            }}
          >
            &#8942;
          </button>
          <ul className="dropdown-menu shadow-lg" aria-labelledby="dropdownMenuButton">
            <li><Link className="dropdown-item" to="/">Home</Link></li>
            <li><hr className="dropdown-divider" /></li>
            <li><h6 className="dropdown-header">Topic Suggestions</h6></li>
            <li><button className="dropdown-item" onClick={() => handleTopicClick('General Knowledge')}>General Knowledge</button></li>
            <li><button className="dropdown-item" onClick={() => handleTopicClick('Science')}>Science</button></li>
            <li><button className="dropdown-item" onClick={() => handleTopicClick('History')}>History</button></li>
            <li><button className="dropdown-item" onClick={() => handleTopicClick('Technology')}>Technology</button></li>
            <li><button className="dropdown-item" onClick={() => handleTopicClick('Sports')}>Sports</button></li>
          </ul>
        </div>
        
        {/* Made the text white with a slight shadow to remain visible over any image */}
        <Link 
          className="navbar-brand ms-3 fw-bold text-white fs-3" 
          to="/" 
          style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.6)' }}
        >
          Exam Portal
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;