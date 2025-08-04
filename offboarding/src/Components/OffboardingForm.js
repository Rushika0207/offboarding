import React, { useState } from 'react';
import axios from 'axios';
import Step1_EmployeeInfo from './Step1_EmployeeInfo';
import Step2_ExitInterview from './Step2_ExitInterview';
import Step3_ClearanceFinal from './Step3_ClearanceFinal';
import './OffboardingForm.css';

const OffboardingForm = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: '',
    employeeId: '',
    email: '',
    phone: '',
    department: '',
    designation: '',
    dateOfJoining: '',
    lastWorkingDay: '',
    reportingManager: '',
    resignationDate: '',
    reasonForLeaving: '',
    resignationLetter: null,
    noticeServed: '',
    workingHours: '',
    satisfactionRating: '',
    reasonChange: '',
    feedback: '',
    suggestions: '',
    recommend: '',
    assets: {
      laptop: false,
      mobile: false,
      accessCard: false,
      simCard: false,
      charger: false,
    },
    itClearance: '',
    financeClearance: '',
    adminClearance: '',
    checklistUpload: null,
    hrNotes: '',
    exitType: '',
    finalApproval: false,
    offboardingDate: '',
  });

  const next = () => setStep((prev) => prev + 1);
  const back = () => setStep((prev) => prev - 1);

  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target;

    if (name in formData.assets) {
      setFormData((prev) => ({
        ...prev,
        assets: { ...prev.assets, [name]: checked },
      }));
    } else if (type === 'file') {
      setFormData((prev) => ({ ...prev, [name]: files[0] }));
    } else if (name === 'finalApproval') {
      setFormData((prev) => ({ ...prev, [name]: checked }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();

    data.append("employee_id", formData.employeeId);
    data.append("full_name", formData.fullName);
    data.append("email", formData.email);
    data.append("phone", formData.phone);
    data.append("department", formData.department);
    data.append("designation", formData.designation);
    data.append("date_of_joining", formData.dateOfJoining);
    data.append("reporting_manager", formData.reportingManager);
    data.append("resignation_date", formData.resignationDate);
    data.append("last_working_day", formData.lastWorkingDay);
    data.append("reason", formData.reasonForLeaving);
    data.append("notice_served", formData.noticeServed);
    data.append("working_hours", formData.workingHours);
    data.append("satisfaction_rating", formData.satisfactionRating);
    data.append("reason_change", formData.reasonChange);
    data.append("feedback", formData.feedback);
    data.append("suggestions", formData.suggestions);
    data.append("recommend", formData.recommend);
    data.append("exit_type", formData.exitType);
    data.append("final_approval", formData.finalApproval ? 'true' : 'false');
    data.append("offboarding_date", formData.offboardingDate);
    data.append("assets", JSON.stringify(formData.assets));
    data.append("it_clearance", formData.itClearance);
    data.append("finance_clearance", formData.financeClearance);
    data.append("admin_clearance", formData.adminClearance);

   if (formData.resignationLetter) {
  data.append("resignation_letter", formData.resignationLetter); // ✅ correct key
}



    if (formData.checklistUpload) {
      data.append("checklist_upload", formData.checklistUpload);
    }

    // ✅ Log all form data before submission
    console.log("📦 FormData content:");
    for (let pair of data.entries()) {
      console.log(`${pair[0]}:`, pair[1]);
    }

    try {
const response = await axios.post("http://localhost:5000/offboarding/requests", data, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });

      alert("✅ Offboarding form submitted successfully!");
      console.log("✅ Server response:", response.data);
    } catch (err) {
      console.error("❌ Submission error:", err.message);
      if (err.response) {
        console.error("🔍 Backend responded with:", err.response.status);
        console.error("🧾 Message:", err.response.data?.error || err.response.data);
      } else if (err.request) {
        console.error("📡 No response received from server.");
      } else {
        console.error("⚠️ Other error:", err.message);
      }
    }
  };

  return (
    <div className="offboarding-form-container">
      <form onSubmit={handleSubmit}>
        {step === 1 && (
          <Step1_EmployeeInfo formData={formData} handleChange={handleChange} />
        )}
        {step === 2 && (
          <Step2_ExitInterview formData={formData} handleChange={handleChange} />
        )}
        {step === 3 && (
          <Step3_ClearanceFinal formData={formData} handleChange={handleChange} />
        )}

        <div className="form-nav">
          {step > 1 && <button type="button" onClick={back}>Back</button>}
          {step < 3 && <button type="button" onClick={next}>Next</button>}
          {step === 3 && <button type="submit">Submit</button>}
        </div>
      </form>
    </div>
  );
};

export default OffboardingForm;
