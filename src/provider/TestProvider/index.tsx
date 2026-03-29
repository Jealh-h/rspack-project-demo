import { createContext } from 'react';

export const TestContext = createContext({
  test: 'test',
  partial: 'partial',
  setTest: (value: string) => {},
  setPartial: (value: string) => {},
});

export const TestProvider = TestContext.Provider;
export const TestConsumer = TestContext.Consumer;

export default TestContext;
export type TestContextType = {
  test: string;
  setTest: (value: string) => void;
};
