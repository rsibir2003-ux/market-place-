import { useState } from 'react';

const customers = [
  {
    id: 1,
    name: 'Nia Roberts',
    interests: 'Wellness products',
    email: 'nia.roberts@email.com',
    joinDate: '2024-01-15',
  },
  {
    id: 2,
    name: 'Jacob Lee',
    interests: 'Home decor',
    email: 'jacob.lee@email.com',
    joinDate: '2024-02-20',
  },
  {
    id: 3,
    name: 'Leila Patel',
    interests: 'Eco-friendly fashion',
    email: 'leila.patel@email.com',
    joinDate: '2024-03-10',
  },
];

function CustomerPage({ onSelectCustomer }) {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredCustomers = customers.filter((customer) =>
    customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    customer.interests.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="page-panel">
      <h2>👥 Customer Directory</h2>
      <p>Choose a customer profile to see details and interests.</p>
      
      <div className="search-bar">
        <input
          type="text"
          placeholder="Search customers by name or interests..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <span className="search-icon">🔍</span>
      </div>

      <div className="card-grid">
        {filteredCustomers.length > 0 ? (
          filteredCustomers.map((customer) => (
            <div key={customer.id} className="card customer-card">
              <div className="card-header">
                <h3>{customer.name}</h3>
                <span className="badge">Joined {customer.joinDate}</span>
              </div>
              <p><strong>Interests:</strong> {customer.interests}</p>
              <p><strong>Email:</strong> {customer.email}</p>
              <button 
                className="action-button"
                onClick={() => onSelectCustomer(customer)}
              >
                See Customer Details →
              </button>
            </div>
          ))
        ) : (
          <p className="no-results">No customers found matching "{searchTerm}"</p>
        )}
      </div>
    </div>
  );
}

export default CustomerPage;
