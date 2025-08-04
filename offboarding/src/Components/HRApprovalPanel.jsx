import React, { useState, useEffect } from 'react';
import axios from 'axios';

const HRApprovalPanel = () => {
  const [searchId, setSearchId] = useState('');
  const [offboardingRequests, setOffboardingRequests] = useState([]);
  const [filteredResults, setFilteredResults] = useState([]);
  const [searchClicked, setSearchClicked] = useState(false);

  // Fetch all offboarding requests on component mount
  useEffect(() => {
    const fetchRequests = async () => {
      try {
        const res = await axios.get("http://localhost:5000/offboarding/requests");
        setOffboardingRequests(res.data);
      } catch (error) {
        console.error("Error fetching offboarding requests:", error);
      }
    };
    fetchRequests();
  }, []);

  const handleSearch = () => {
    const result = offboardingRequests.filter(
      (item) => item.employee_id.toLowerCase() === searchId.toLowerCase()
    );
    setFilteredResults(result);
    setSearchClicked(true);
  };

  // Reset results when user clears or edits input
  useEffect(() => {
    if (searchId === '') {
      setFilteredResults([]);
      setSearchClicked(false);
    }
  }, [searchId]);

  return (
    <div className="hr-approval-panel">
      <h2 className="panel-heading">HR Approval Panel</h2>

      <div className="search-bar">
        <input
          type="text"
          placeholder="Enter Employee ID"
          value={searchId}
          onChange={(e) => setSearchId(e.target.value)}
        />
        <button onClick={handleSearch}>Search</button>
      </div>

      {filteredResults.length > 0 ? (
        <div className="results">
          {filteredResults.map((item) => (
            <div key={item.id} className="result-card">
              <p><strong>Employee ID:</strong> {item.employee_id}</p>
              <p><strong>Name:</strong> {item.full_name}</p>
              <p><strong>Department:</strong> {item.department}</p>
              <p><strong>Last Working Day:</strong> {item.last_working_day}</p>
              <p>
                <strong>Status:</strong>{" "}
                <span
                  style={{
                    color:
                      item.status === "Approved"
                        ? "green"
                        : item.status === "Rejected"
                        ? "red"
                        : "gray",
                    fontWeight: "bold",
                  }}
                >
                  {item.status}
                </span>
              </p>
            </div>
          ))}
        </div>
      ) : (
        searchClicked && <p>No record found for ID: {searchId}</p>
      )}
    </div>
  );
};

export default HRApprovalPanel;
