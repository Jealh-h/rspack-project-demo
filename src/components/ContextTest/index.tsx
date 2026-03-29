import { useContext, useState } from 'react';
import { TestContext, TestProvider } from '../../provider/TestProvider';
import ReactDOM from 'react-dom';

/**
 * ContextTest component to demonstrate context usage.
 */

export default function ContextTest() {
  const [test, setTest] = useState<string>('test');
  const [partial, setPartial] = useState<string>('partial');

  return (
    <TestProvider value={{ test, partial, setTest, setPartial }}>
      <ContextTestInner />
    </TestProvider>
  );
}

function ContextTestInner() {
  const { test, partial } = useContext(TestContext);
  console.log('[context]render context test component');
  return (
    <div>
      <h1>Context Test Component</h1>
      <p>This is a placeholder for context testing.</p>
      <p>Context test value: {test}</p>
      <p>Context partial value: {partial}</p>
      <SecondaryComponent />
    </div>
  );
}

const SecondaryComponent = () => {
  const { test, partial, setTest } = useContext(TestContext);
  console.log('[context]render secondary component');
  return (
    <div>
      <h2>Secondary Component</h2>
      <p>Current Test Value: {test}</p>
      <p>Current Partial Value: {partial}</p>
      <button onClick={() => setTest('Updated Value')}>
        Update Test Value
      </button>
      <ThirdComponent />
    </div>
  );
};

const ThirdComponent = () => {
  const { test, partial } = useContext(TestContext);
  console.log('[context]render third component');
  return (
    <div>
      <h2>Third Component</h2>
      <p>Test Value in Third Component: {test}</p>
      <p>Partial Value in Third Component: {partial}</p>
      <FourthComponent />
    </div>
  );
};

const FourthComponent = () => {
  const { test, partial, setPartial } = useContext(TestContext);
  console.log('[context]render fourth component');
  return (
    <div>
      <h2>Fourth Component</h2>
      <p>Test Value in Fourth Component: {test}</p>
      <p>Partial Value in Fourth Component: {partial}</p>
      {ReactDOM.createPortal(<FifthComponent />, document.body)}
      <button onClick={() => setPartial('LLL>>>')}>Update partial</button>
    </div>
  );
};

const FifthComponent = () => {
  const { test, partial, setPartial } = useContext(TestContext);
  console.log('[context]render fifth component', test);
  return (
    <div>
      <h2>Fifth Component</h2>
      <p>Test Value in Fifth Component: {test}</p>
      <p>Partial Value in Fifth Component: {partial}</p>
      <button onClick={() => setPartial('LLL>>>')}>Update partial</button>
    </div>
  );
};
