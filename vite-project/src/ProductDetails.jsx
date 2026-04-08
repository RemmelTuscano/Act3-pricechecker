import { useState } from 'react';

const ProductDetails = ({ onCalculate, onReset }) => {
  const [productName, setProductName] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [unitPrice, setUnitPrice] = useState(0);

  const handleCalculate = () => {
    const total = quantity * unitPrice;
    onCalculate({ productName, quantity, unitPrice, total });
  };

  const handleReset = () => {
    setProductName('');
    setQuantity(1);
    setUnitPrice(0);
    onReset();
  };

  return (
    <div>
      <h2>Product Details</h2>
      <label>
        Product Name:
        <input
          type="text"
          value={productName}
          onChange={(e) => setProductName(e.target.value)}
        />
      </label>
      <br />
      <label>
        Quantity:
        <input
          type="number"
          value={quantity}
          onChange={(e) => setQuantity(Number(e.target.value))}
          min="1"
        />
      </label>
      <br />
      <label>
        Unit Price:
        <input
          type="number"
          value={unitPrice}
          onChange={(e) => setUnitPrice(Number(e.target.value))}
          min="0"
          step="0.01"
        />
      </label>
      <br />
      <button onClick={handleCalculate}>Calculate</button>
      <button onClick={handleReset}>Reset</button>
    </div>
  );
};

export default ProductDetails;