import { Link } from 'react-router-dom';

const Navigation = () => {
  return (
    <nav>
      <Link to="/">Home</Link> | <Link to="/price-checker">Price Checker</Link> | <Link to="/api-practice">API Practice</Link>
    </nav>
  );
};

export default Navigation;