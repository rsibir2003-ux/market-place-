function VendorDetails({ vendor, onBack }) {
  return (
    <div className="detail-panel">
      <button className="back-button" onClick={onBack}>← Back to Vendors</button>
      <h2>{vendor.name}</h2>
      <p><strong>Product:</strong> {vendor.product}</p>
      <p><strong>Email:</strong> {vendor.email}</p>
      <p>
        <strong>Description:</strong> This vendor specializes in premium products and has a strong track record of reliable shipping and customer satisfaction.
      </p>
      <div className="highlight-box">
        <p><strong>Vendor ID:</strong> {vendor.id}</p>
        <p>Available for direct product listings and bulk orders.</p>
      </div>
    </div>
  );
}

export default VendorDetails;
