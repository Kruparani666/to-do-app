import React from 'react';
import Sidebar from '../components/Sidebar';
import Tasks from '../components/Tasks';
import './Home.css';

const Home = () => {
  return (
    <div className="home-container">
      <Sidebar />
      <div className="main-content">
        <h2>All your tasks</h2>
        <Tasks />
      </div>
    </div>
  );
};

export default Home;
