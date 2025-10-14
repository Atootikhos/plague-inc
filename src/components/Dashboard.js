import React, { useContext } from 'react';
import { GameContext } from '../context/GameContext';

const Dashboard = () => {
  const { state } = useContext(GameContext);
  const { infected, dead, healthy, cureProgress, dnaPoints } = state;

  return (
    <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
      <h2 className="text-xl font-bold mb-2 text-blue-500" style={{ color: '#3B82F6' }}>Global Stats</h2>
      <p>Infected: <span className="font-bold text-red-500">{infected.toLocaleString()}</span></p>
      <p>Dead: <span className="font-bold">{dead.toLocaleString()}</span></p>
      <p>Healthy: <span className="font-bold text-green-500">{healthy.toLocaleString()}</span></p>
      <p>Cure Progress: <span className="font-bold text-blue-400">{cureProgress}%</span></p>
      <p>DNA Points: <span className="font-bold text-yellow-500">{dnaPoints}</span></p>
    </div>
  );
};

export default Dashboard;
