import React, { useState, useEffect } from 'react';
import axios from 'axios';

const ExitInterviewTab = () => {
  const [employeeId, setEmployeeId] = useState('');
  const [interview, setInterview] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [searchClicked, setSearchClicked] = useState(false);

  const handleSearch = async () => {
    if (!employeeId.trim()) {
      setError('Please enter your Employee ID.');
      setInterview(null);
      setSearchClicked(true);
      return;
    }

    setLoading(true);
    setError('');
    setSearchClicked(true);

    try {
      const res = await axios.get(
        `http://localhost:5000/offboarding/interviews/${employeeId}`
      );
      setInterview(res.data);
    } catch (err) {
      setInterview(null);
      setError('No interview scheduled yet or invalid Employee ID.');
    } finally {
      setLoading(false);
    }
  };

  // Reset details & error when input is cleared or edited
  useEffect(() => {
    if (!employeeId) {
      setInterview(null);
      setError('');
      setSearchClicked(false);
    }
  }, [employeeId]);

  return (
    <div className="interview-scheduler">
      <h2 className="panel-heading">My Exit Interview</h2>

      <div className="search-bar">
        <input
          type="text"
          placeholder="Enter your Employee ID"
          value={employeeId}
          onChange={(e) => setEmployeeId(e.target.value)}
        />
        <button onClick={handleSearch}>View</button>
      </div>

      {loading && <p>Loading interview details...</p>}
      {!loading && error && searchClicked && (
        <p style={{ color: 'red' }}>{error}</p>
      )}

      {interview && (
        <div className="result-card">
          <p>
            <strong>Date:</strong>{' '}
            {new Date(interview.interview_date).toLocaleDateString()}
          </p>
          <p>
            <strong>Time:</strong>{' '}
            {new Date(interview.interview_date).toLocaleTimeString([], {
              hour: '2-digit',
              minute: '2-digit',
            })}
          </p>
          <p>
            <strong>Mode:</strong> {interview.mode}
          </p>
          <p>
            <strong>Interviewer:</strong> {interview.interviewer_name}
          </p>
          <p>
            <strong>Notes:</strong> {interview.notes || '—'}
          </p>
        </div>
      )}
    </div>
  );
};

export default ExitInterviewTab;
