// This file will contain the core logic for disease transmission, mutation, and cure research.

/**
 * Calculates the spread of the disease for a single game tick.
 * @param {object} state - The current game state from GameContext.
 * @returns {object} - The new state after the disease has spread.
 */
export const updateWorld = (state) => {
  const { countries } = state;
  let totalInfected = 0;
  let totalDead = 0;
  let totalPopulation = 0;

  const newCountries = countries.map((country) => {
    let newInfected = country.infected;
    if (country.infected > 0) {
      // Simple infection model: 1% of the infected population infects new people each tick
      const newlyInfected = Math.floor(country.infected * 0.01);
      newInfected += newlyInfected;
    }

    // Ensure infected doesn't exceed population
    if (newInfected > country.population) {
      newInfected = country.population;
    }

    totalInfected += newInfected;
    totalDead += country.dead; // Deaths will be implemented later
    totalPopulation += country.population;

    return { ...country, infected: newInfected };
  });

  // For now, let's just infect one person in the first country to start the pandemic
  if (state.infected === 0 && newCountries.length > 0) {
    newCountries[0].infected = 1;
    totalInfected = 1;
  }

  return {
    ...state,
    countries: newCountries,
    infected: totalInfected,
    dead: totalDead,
    healthy: totalPopulation - totalInfected - totalDead,
  };
};
