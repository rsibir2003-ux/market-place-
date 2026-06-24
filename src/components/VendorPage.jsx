import { useState } from 'react';

const vendors = [
  {
    id: 1,
    name: 'Aurora Supplies',
    product: 'Organic skincare',
    email: 'hello@aurorasupplies.com',
    rating: 4.8,
  },
  {
    id: 2,
    name: 'BluePeak Goods',
    product: 'Handcrafted furniture',
    email: 'contact@bluepeakgoods.com',
    rating: 4.6,
  },
  {
    id: 3,
    name: 'EverTrend Apparel',
    product: 'Sustainable fashion',
    email: 'sales@evertrend.com',
    rating: 4.9,
  },
];

function VendorPage({ onSelectVendor }) {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredVendors = vendors.filter((vendor) =>
    vendor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    vendor.product.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="page-panel">
      <h2>🏪 Vendor Marketplace</h2>
      <p>Browse vendors and view their product listings.</p>
      
      <div className="search-bar">
        <input
          type="text"
          placeholder="Search vendors by name or product..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <span className="search-icon">🔍</span>
      </div>

      <div className="card-grid">
        {filteredVendors.length > 0 ? (
          filteredVendors.map((vendor) => (
            <div key={vendor.id} className="card vendor-card">
              <div className="card-header">
                <h3>{vendor.name}</h3>
                <span className="rating">⭐ {vendor.rating}</span>
              </div>
              <p><strong>Product:</strong> {vendor.product}</p>
              <p><strong>Email:</strong> {vendor.email}</p>
              <button 
                className="action-button"
                onClick={() => onSelectVendor(vendor)}
              >
                See Vendor Details →
              </button>
            </div>
          ))
        ) : (
          <p className="no-results">No vendors found matching "{searchTerm}"</p>
        )}
      </div>
    </div>
  );
}

export default VendorPage;
