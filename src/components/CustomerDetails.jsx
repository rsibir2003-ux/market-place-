function CustomerDetails({ customer, onBack }) {
  return (
    <div className="detail-panel">
      <button className="back-button" onClick={onBack}>← Back to Customers</button>
      <h2>{customer.name}</h2>
      <p><strong>Interests:</strong> {customer.interests}</p>
      <p><strong>Email:</strong> {customer.email}</p>
      <p>
        <strong>Profile Notes:</strong> This customer is actively looking for curated product recommendations and values sustainability, quality, and fast delivery.
      </p>
      <div className="highlight-box">
        <p><strong>Customer ID:</strong> {customer.id}</p>
        <p>Ready to purchase from trusted vendors.</p>
      </div>
    </div>
  );
}

export default CustomerDetails;
