import React from 'react';

const Step2_ExitInterview = ({ formData, handleChange }) => (
  <>
    <div className="form-group">
      <label>Resignation Date:</label>
      <input
        type="date"
        name="resignationDate"
        value={formData.resignationDate}
        onChange={handleChange}
      />
    </div>

    <div className="form-group">
      <label>Reason for Leaving:</label>
      <input
        type="text"
        name="reasonForLeaving"
        placeholder="Enter reason for leaving"
        value={formData.reasonForLeaving}
        onChange={handleChange}
      />
    </div>

    <div className="form-group">
      <label>Upload Resignation Letter:</label>
      <input type="file" name="resignationLetter" onChange={handleChange} />
      {formData.resignationLetter && (
        <p style={{ marginTop: '5px', fontSize: '0.9em', color: '#333' }}>
          <strong>File selected:</strong> {formData.resignationLetter.name}
        </p>
      )}
    </div>

    <div className="form-group">
      <label>Notice Period Served:</label>
      <select
        name="noticeServed"
        value={formData.noticeServed}
        onChange={handleChange}
      >
        <option value="">Select</option>
        <option value="Yes">Yes</option>
        <option value="No">No</option>
      </select>
    </div>

    <div className="form-group">
      <label>Average Working Hours:</label>
      <input
        type="text"
        name="workingHours"
        placeholder="e.g. 8 hours/day"
        value={formData.workingHours}
        onChange={handleChange}
      />
    </div>

    <div className="form-group">
      <label>Job Satisfaction (1-10):</label>
      <input
        type="number"
        name="satisfactionRating"
        min="1"
        max="10"
        placeholder="Rate from 1 to 10"
        value={formData.satisfactionRating}
        onChange={handleChange}
      />
    </div>

    <div className="form-group">
      <label>Reason for Job Change:</label>
      <input
        type="text"
        name="reasonChange"
        placeholder="Enter job change reason"
        value={formData.reasonChange}
        onChange={handleChange}
      />
    </div>

    <div className="form-group">
      <label>Feedback:</label>
      <textarea
        name="feedback"
        placeholder="Your feedback here"
        value={formData.feedback}
        onChange={handleChange}
      />
    </div>

    <div className="form-group">
      <label>Suggestions for Improvement:</label>
      <textarea
        name="suggestions"
        placeholder="Any suggestions?"
        value={formData.suggestions}
        onChange={handleChange}
      />
    </div>

    <div className="form-group">
      <label>Would You Recommend Us?</label>
      <select
        name="recommend"
        value={formData.recommend}
        onChange={handleChange}
      >
        <option value="">Select</option>
        <option>Yes</option>
        <option>No</option>
      </select>
    </div>
  </>
);

export default Step2_ExitInterview;
