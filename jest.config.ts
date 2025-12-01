import type { JestConfigWithTsJest } from 'ts-jest';

const config: JestConfigWithTsJest = {
  preset: 'ts-jest',
  testEnvironment: 'jsdom',

  // Где искать тесты (можно менять на '<rootDir>/tests' если хочешь отдельную папку)
  roots: ['<rootDir>/src'],

  // Какие расширения модулей понимать
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'json', 'node'],

  // Какие файлы считать тестами
  testMatch: ['**/?(*.)+(spec|test).[tj]s?(x)', '**/*.test.ts'],

  // Трансформеры: ts -> ts-jest, стили — mock
  transform: {
    '^.+\\.(ts|tsx)$': 'ts-jest'
  },

  // Замокать импорты стилей и картинок
  moduleNameMapper: {
    // css / scss маппинг (используем identity-obj-proxy для удобства)
    '\\.(css|less|scss|sass)$': 'identity-obj-proxy',

    // изображения и шрифты -> мок
    '\\.(jpg|jpeg|png|gif|webp|svg)$': '<rootDir>/__mocks__/fileMock.ts',

    // алиасы из tsconfig.json
    '^@pages(.*)$': '<rootDir>/src/pages$1',
    '^@components(.*)$': '<rootDir>/src/components$1',
    '^@ui(.*)$': '<rootDir>/src/components/ui$1',
    '^@ui-pages(.*)$': '<rootDir>/src/components/ui/pages$1',
    '^@utils-types$': '<rootDir>/src/utils/types',
    '^@api$': '<rootDir>/src/utils/burger-api.ts',
    '^@slices(.*)$': '<rootDir>/src/services/slices$1',
    '^@thunks(.*)$': '<rootDir>/src/services/thunks$1',
    '^@services(.*)$': '<rootDir>/src/services$1'
  },

  // Откуда брать coverage
  collectCoverage: true,
  collectCoverageFrom: [
    'src/**/*.{ts,tsx}',
    '!src/**/*.d.ts',
    '!src/**/__mocks__/**',
    '!src/**/__tests__/**',
    '!**/node_modules/**'
  ],
  coverageDirectory: 'coverage',
  coverageProvider: 'v8',

  // Игнорировать node_modules для трансформаций
  transformIgnorePatterns: ['/node_modules/']
};

export default config;
