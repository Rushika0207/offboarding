
import React, { useState } from 'react';
import OffboardingForm from './OffboardingForm';
import HRApprovalPanel from './HRApprovalPanel';
import ExitInterviewScheduler from './ExitInterviewScheduler';
import ExitSummary from './ExitSummary';

import './Tabs.css'; // You can style the tab layout separately

const CombinedOffboarding = () => {
  const [activeTab, setActiveTab] = useState('form');

  const renderTab = () => {
    switch (activeTab) {
      case 'form':
        return <OffboardingForm />;
      case 'approval':
        return <HRApprovalPanel />;
      case 'interview':
        return <ExitInterviewScheduler />;
      case 'summary':
        return <ExitSummary />;
      default:
        return null;
    }
  };

  return (
  <div className="offboarding-tabs">
    <h2 className="main-header">Employee Offboarding</h2>

    <div className="tab-bar">
      <button className={activeTab === 'form' ? 'active' : ''} onClick={() => setActiveTab('form')}>📝 Offboarding Form</button>
      <button className={activeTab === 'approval' ? 'active' : ''} onClick={() => setActiveTab('approval')}>✅ HR Approval</button>
      <button className={activeTab === 'interview' ? 'active' : ''} onClick={() => setActiveTab('interview')}>📅 Exit Interview</button>
      <button className={activeTab === 'summary' ? 'active' : ''} onClick={() => setActiveTab('summary')}>📄 Summary</button>
    </div>

    <div className="tab-content">{renderTab()}</div>
  </div>
);


      
};

export default CombinedOffboarding;
