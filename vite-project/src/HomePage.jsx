import { useEffect } from 'react';

const HomePage = () => {
  useEffect(() => {
    document.title = 'Home';
  }, []);

  return (
    <div>
      <h1>Home Page</h1>
      <h2>Conditional Rendering</h2>
      <p>Conditional rendering in React allows you to render different UI elements based on certain conditions.</p>

      <h2>UseEffects</h2>
      <p>useEffect is a React Hook that lets you perform side effects in function components.</p>

      <h2>Routing Components</h2>
      <p>React Router provides components like BrowserRouter, Routes, Route , Link , and Outlet .</p>

      <h2>HTTP Requests with Axios</h2>
      <p>Axios is a promise-based HTTP client for making requests to APIs. It supports GET, POST, PUT, DELETE methods and handles responses and errors easily.</p>
    </div>
  );
};

export default HomePage;