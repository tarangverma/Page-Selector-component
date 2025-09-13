import { useState } from 'react';
import './PageSelector.css';
import line from "./assets/Line.svg"

export default function PageSelector() {
  const [selectedPages, setSelectedPages] = useState([]);
  const pages = ['Page 1', 'Page 2', 'Page 3', 'Page 4'];

  const allSelected = selectedPages.length === pages.length;

  const handleAllPagesChange = (e) => {
    if (e.target.checked) {
      setSelectedPages([...pages]);
    } else {
      setSelectedPages([]);
    }
  };

  const handlePageChange = (page, checked) => {
    if (checked) {
      setSelectedPages([...selectedPages, page]);
    } else {
      setSelectedPages(selectedPages.filter(p => p !== page));
    }
  };

  const handleDone = () => {
    console.log('Selected pages:', selectedPages);
    alert(`Selected pages: ${selectedPages.join(', ') || 'None'}`);
  };

  return (
    <div className="page-container space-grotesk-300">
      <div className="page-card">
        
        {/* ✅ All Pages Section */}
        <div className="section-all">
          <div className="page-item">
            <label className="page-label">All pages</label>
            <div className="checkbox-wrapper">
              <input
                type="checkbox"
                checked={allSelected}
                onChange={handleAllPagesChange}
                className="page-checkbox"
              />
            </div>
          </div>
        </div>

        {/* ✅ Divider */}
         <div className="section-divider">
          <img src={line} />
        </div>

        {/* ✅ Individual Pages Section */}
        <div className="section-pages">
          {pages.map((page) => (
            <div key={page} className="page-item">
              <label className="page-label">{page}</label>
              <div className="checkbox-wrapper">
                <input
                  type="checkbox"
                  checked={selectedPages.includes(page)}
                  onChange={(e) => handlePageChange(page, e.target.checked)}
                  className="page-checkbox"
                />
              </div>
            </div>
          ))}
        </div>

        {/* ✅ Divider */}
        <div className="section-divider">
          <img src={line} />
        </div>

        {/* ✅ Button Section */}
        <div className="section-button">
          <button onClick={handleDone} className="done-btn">
            Done
          </button>
        </div>

      </div>
    </div>
  );
}
