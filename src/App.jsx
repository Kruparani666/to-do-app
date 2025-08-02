import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Login from './pages/Login.jsx';
import Home from './pages/Home.jsx';
import { TaskProvider } from './context/TaskContext.jsx';

const App = () => {
  return (
    <TaskProvider>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/home" element={<Home />} />
      </Routes>
    </TaskProvider>
  );
};

export default App;
