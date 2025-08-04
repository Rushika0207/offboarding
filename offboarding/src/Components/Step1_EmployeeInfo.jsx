const Step1_EmployeeInfo = ({ formData, handleChange }) => (
  <>
    <h3>Step 1: Employee Information</h3>
    {[
      ['Full Name', 'fullName', 'text', 'Enter full name'],
      ['Employee ID', 'employeeId', 'text', 'Enter employee ID'],
      ['Email', 'email', 'text', 'Enter email address'],
      ['Phone', 'phone', 'text', 'Enter phone number'],
      ['Department', 'department', 'text', 'Enter department'],
      ['Designation', 'designation', 'text', 'Enter designation'],
      ['Date of Joining', 'dateOfJoining', 'date'],
      ['Last Working Day', 'lastWorkingDay', 'date'],
      ['Reporting Manager', 'reportingManager', 'text', 'Enter manager name']
    ].map(([label, name, type = 'text', placeholder = '']) => (
      <div className="form-group" key={name}>
        <label>{label}:</label>
        <input
          type={type}
          name={name}
          value={formData[name]}
          onChange={handleChange}
          required
          placeholder={placeholder}
        />
      </div>
    ))}
  </>
);

export default Step1_EmployeeInfo;
