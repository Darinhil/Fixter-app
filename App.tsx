
import React, { useState } from 'react';
import { View } from './types';
import CustomerDashboard from './components/CustomerDashboard';
import RequestForm from './components/RequestForm';
import FixerPortal from './components/FixerPortal';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>(View.CUSTOMER_DASHBOARD);

  const renderView = () => {
    switch (currentView) {
      case View.CUSTOMER_DASHBOARD:
        return <CustomerDashboard navigateToRequest={() => setCurrentView(View.CREATE_REQUEST)} />;
      case View.CREATE_REQUEST:
        return <RequestForm 
          onBack={() => setCurrentView(View.CUSTOMER_DASHBOARD)} 
          onFinish={() => setCurrentView(View.FIXER_PORTAL)} 
        />;
      case View.FIXER_PORTAL:
        return <FixerPortal navigateToCustomer={() => setCurrentView(View.CUSTOMER_DASHBOARD)} />;
      default:
        return <CustomerDashboard navigateToRequest={() => setCurrentView(View.CREATE_REQUEST)} />;
    }
  };

  return (
    <div className="flex h-screen overflow-hidden">
      {renderView()}
    </div>
  );
};

export default App;
