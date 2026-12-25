module.exports = {
  moduleFileExtensions: ['js', 'json', 'jsx', 'ts', 'tsx', 'mjs', 'node'],
  transform: {
    '^.+\\.ts$': 'ts-jest',
    '^.+\\.(tsx|mjs)$': ['ts-jest', { tsconfig: 'test/tsconfig.json' }],
  },
  transformIgnorePatterns: ['/node_modules/(?!preact/)'],
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1',
  },
  coverageReporters: ['html', 'json-summary', 'text-summary', 'lcov', 'clover'],
  testEnvironment: 'node',
};
