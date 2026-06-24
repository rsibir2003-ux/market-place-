import { useState } from 'react';
import HomePage from './components/HomePage.jsx';
import VendorPage from './components/VendorPage.jsx';
import CustomerPage from './components/CustomerPage.jsx';
import VendorDetails from './components/VendorDetails.jsx';
import CustomerDetails from './components/CustomerDetails.jsx';

const pages = {
  home: 'home',
  vendor: 'vendor',
  customer: 'customer',
  vendorDetails: 'vendorDetails',
  customerDetails: 'customerDetails',
};

function App() {
  const [currentPage, setCurrentPage] = useState(pages.home);
  const [selectedVendor, setSelectedVendor] = useState(null);
  const [selectedCustomer, setSelectedCustomer] = useState(null);

  function navigate(page, item = null) {
    setCurrentPage(page);
    if (page === pages.vendorDetails) {
      setSelectedVendor(item);
    }
    if (page === pages.customerDetails) {
      setSelectedCustomer(item);
    }
  }

  return (
    <div className="app-shell">
      <header>
        <h1>🏪 Cashify Marketplace</h1>
        <nav>
          <button onClick={() => navigate(pages.home)}>Home</button>
          <button onClick={() => navigate(pages.vendor)}>Vendors</button>
          <button onClick={() => navigate(pages.customer)}>Customers</button>
        </nav>
      </header>

      <main>
        {currentPage === pages.home && (
          <HomePage onNavigate={navigate} />
        )}

        {currentPage === pages.vendor && (
          <VendorPage onSelectVendor={(vendor) => navigate(pages.vendorDetails, vendor)} />
        )}

        {currentPage === pages.customer && (
          <CustomerPage onSelectCustomer={(customer) => navigate(pages.customerDetails, customer)} />
        )}

        {currentPage === pages.vendorDetails && selectedVendor && (
          <VendorDetails vendor={selectedVendor} onBack={() => navigate(pages.vendor)} />
        )}

        {currentPage === pages.customerDetails && selectedCustomer && (
          <CustomerDetails customer={selectedCustomer} onBack={() => navigate(pages.customer)} />
        )}
      </main>
    </div>
  );
}

export default App;
