const BillingDetails = ({ data }) => {
  return (
    <div>
      <h2>Billing Details</h2>
      <p>Product Name: {data.productName}</p>
      <p>Quantity: {data.quantity}</p>
      <p>Unit Price: ${data.unitPrice.toFixed(2)}</p>
      <p>Total Price: ${data.total.toFixed(2)}</p>
    </div>
  );
};

export default BillingDetails;