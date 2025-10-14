import React, 'react';
import { createContext, useReducer } from 'react';
import countriesData from '../data/countries.json';
import { updateWorld } from '../game/diseaseLogic';

const initialState = {
  infected: 0,
  dead: 0,
  healthy: 7_800_000_000,
  cureProgress: 0,
  dnaPoints: 0,
  countries: countriesData,
  gameSpeed: 1000, // 1 second
  isPaused: false,
};

const GameContext = createContext(initialState);

const gameReducer = (state, action) => {
  switch (action.type) {
    case 'TICK':
      return updateWorld(state);
    case 'UPDATE_STATS':
      return { ...state, ...action.payload };
    case 'TOGGLE_PAUSE':
      return { ...state, isPaused: !state.isPaused };
    case 'SET_GAME_SPEED':
      return { ...state, gameSpeed: action.payload };
    default:
      return state;
  }
};

const GameProvider = ({ children }) => {
  const [state, dispatch] = useReducer(gameReducer, initialState);

  return (
    <GameContext.Provider value={{ state, dispatch }}>
      {children}
    </GameContext.Provider>
  );
};

export { GameContext, GameProvider };
