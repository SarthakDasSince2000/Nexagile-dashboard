import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from './hooks/useAuth';
import { CrudProvider } from './context/CrudContext';
import { AppRoutes } from './routes/AppRoutes';
import './styles/index.css';

function App() {
  return (
    <AuthProvider>
      <CrudProvider>
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </CrudProvider>
    </AuthProvider>
  );
}

export default App;
