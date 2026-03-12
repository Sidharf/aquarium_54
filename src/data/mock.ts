/**
 * Mock data for aquarium_54 - localhost benchmark (no backend)
 * All features use static/hardcoded data
 */

export const MOCK_TANK_STATE = {
  filterOn: true,
  scumLevel: 0,
} as const;

export const MOCK_FISH_POSITIONS = {
  orangefish: { x: 0.8, y: -0.6, z: 0.3 },
  bluefish: { x: 0, y: 0, z: 0 },
} as const;

export const MOCK_PLANT_POSITION = { x: 0.9, y: -0.7, z: -0.5 } as const;

export const MOCK_PEBBLE_COUNT = 12;
