import React, { useState, useEffect } from "react";
import axios from "axios";

const ExitSummary = () => {
  const [searchId, setSearchId] = useState("");
  const [summary, setSummary] = useState(null);
  const [error, setError] = useState("");
  const [searchClicked, setSearchClicked] = useState(false);

  const fetchSummary = async () => {
    if (!searchId.trim()) {
      setError("Please enter your Employee ID.");
      setSummary(null);
      setSearchClicked(true);
      return;
    }

    try {
      const res = await axios.get(
        `http://localhost:5000/offboarding/summary/${searchId}`
      );
      setSummary(res.data);
      setError("");
    } catch (err) {
      setSummary(null);
      setError("No summary found for this Employee ID.");
    }
    setSearchClicked(true);
  };

  // Clear results & error when input is cleared
  useEffect(() => {
    if (!searchId) {
      setSummary(null);
      setError("");
      setSearchClicked(false);
    }
  }, [searchId]);

  return (
    <div className="exit-summary">
      <h2 className="panel-heading">Final Exit Summary</h2>

      <div className="search-bar">
        <input
          type="text"
          placeholder="Enter Employee ID"
          value={searchId}
          onChange={(e) => setSearchId(e.target.value)}
        />
        <button onClick={fetchSummary}>Search</button>
      </div>

      {error && searchClicked && <p className="error-msg">{error}</p>}

      {summary && (
        <div className="result-card">
          <p><strong>Employee ID:</strong> {summary.employee_id}</p>
          <p><strong>Final Feedback:</strong> {summary.final_feedback}</p>
          <p><strong>Clearance Status:</strong> {summary.clearance_status}</p>
          <p><strong>Exit Remarks:</strong> {summary.exit_remarks}</p>
          <p><strong>Recorded On:</strong> {new Date(summary.created_at).toLocaleString()}</p>
        </div>
      )}
    </div>
  );
};

export default ExitSummary;
