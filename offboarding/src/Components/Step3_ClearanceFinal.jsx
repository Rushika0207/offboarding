const Step3_ClearanceFinal = ({ formData, handleChange }) => (
  <>
    <div className="form-group">
      <label>Assets Returned:</label>
      <div className="checkbox-group">
        {Object.keys(formData.assets).map((item) => (
          <label key={item}>
            <input
              type="checkbox"
              name={item}
              checked={formData.assets[item]}
              onChange={handleChange}
            />
            {item.charAt(0).toUpperCase() + item.slice(1)}
          </label>
        ))}
      </div>
    </div>

    <div className="form-group">
      <label>IT Clearance:</label>
      <select name="itClearance" value={formData.itClearance} onChange={handleChange}>
        <option value="">Select</option>
        <option>Pending</option>
        <option>Cleared</option>
      </select>
    </div>

    <div className="form-group">
      <label>Finance Clearance:</label>
      <select name="financeClearance" value={formData.financeClearance} onChange={handleChange}>
        <option value="">Select</option>
        <option>Pending</option>
        <option>Cleared</option>
      </select>
    </div>

    <div className="form-group">
      <label>Admin Clearance:</label>
      <select name="adminClearance" value={formData.adminClearance} onChange={handleChange}>
        <option value="">Select</option>
        <option>Pending</option>
        <option>Cleared</option>
      </select>
    </div>

    <div className="form-group">
      <label>Upload Exit Checklist (PDF/Doc):</label>
      <input type="file" name="checklistUpload" onChange={handleChange} />
    </div>

    <div className="form-group">
      <label>HR Notes:</label>
      <textarea
        name="hrNotes"
        placeholder="Internal notes for HR"
        value={formData.hrNotes}
        onChange={handleChange}
      />
    </div>

    <div className="form-group">
      <label>Exit Type:</label>
      <select name="exitType" value={formData.exitType} onChange={handleChange}>
        <option value="">Select</option>
        <option>Voluntary</option>
        <option>Termination</option>
        <option>Retirement</option>
      </select>
    </div>

    <div className="form-group">
      <label>
        <input
          type="checkbox"
          name="finalApproval"
          checked={formData.finalApproval}
          onChange={handleChange}
        />
        Final HR Approval
      </label>
    </div>

    <div className="form-group">
      <label>Offboarding Completion Date:</label>
      <input
        type="date"
        name="offboardingDate"
        value={formData.offboardingDate}
        onChange={handleChange}
      />
    </div>
  </>
);

export default Step3_ClearanceFinal;
