import React, { useContext, useEffect } from 'react';
import { GameContext } from '../context/GameContext';

const GameLoop = () => {
  const { state, dispatch } = useContext(GameContext);
  const { gameSpeed, isPaused } = state;

  useEffect(() => {
    if (isPaused) {
      return;
    }

    const gameTick = setInterval(() => {
      dispatch({ type: 'TICK' });
    }, gameSpeed);

    return () => clearInterval(gameTick);
  }, [gameSpeed, isPaused, dispatch]);

  return null; // This component does not render anything
};

export default GameLoop;
