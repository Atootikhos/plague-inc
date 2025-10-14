import { updateWorld } from './diseaseLogic';
import countriesData from '../data/countries.json';

describe('diseaseLogic', () => {
  it('should infect one person in the first country if no one is infected yet', () => {
    const initialState = {
      infected: 0,
      dead: 0,
      healthy: 7_800_000_000,
      cureProgress: 0,
      dnaPoints: 0,
      countries: countriesData,
    };

    const newState = updateWorld(initialState);

    expect(newState.infected).toBe(1);
    expect(newState.countries[0].infected).toBe(1);
  });

  it('should spread the infection within a country', () => {
    const initialState = {
      infected: 100,
      dead: 0,
      healthy: 7_800_000_000 - 100,
      cureProgress: 0,
      dnaPoints: 0,
      countries: [
        {
          id: 1,
          name: 'Testland',
          population: 10000,
          infected: 100,
          dead: 0,
        },
      ],
    };

    const newState = updateWorld(initialState);

    // 1% of 100 is 1, so new infected should be 100 + 1 = 101
    expect(newState.countries[0].infected).toBe(101);
    expect(newState.infected).toBe(101);
  });
});
