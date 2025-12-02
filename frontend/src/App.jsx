import React from 'react';
import { Outlet } from 'react-router-dom';
import { Container } from 'react-bootstrap';
import Header from './components/Header';
import 'bootstrap/dist/css/bootstrap.min.css'; // Standard Bootstrap
import './index.css'; // 🚨 Your custom styles

function App() {
  return (
    <>
      <Header />
      <main className='py-3'>
        <Container>
          <Outlet />
        </Container>
      </main>
    </>
  );
}

export default App;