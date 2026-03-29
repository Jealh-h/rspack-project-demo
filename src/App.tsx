import { useEffect, useState } from 'react';
import reactLogo from './assets/react.svg';
import { KeyTest } from './components/keytest';
import { PropsTest } from './components/PropsTest';
import ContextTest from './components/ContextTest';
import ContextError from './components/ContextError';
import { UpdatedHookTestComp } from './components/UpdateHook';
import MyUpload from './components/Upload';
import { PlusOutlined } from '@ant-design/icons';

function App() {
  const [count, setCount] = useState<number>(0);
  const [list, setList] = useState<string[]>([]);
  const [fileList, setFileList] = useState<Array<any>>([]); // 准备上传的文件
  const fileChange = (files: Array<any>) => {
    setFileList(files);
  };

  useEffect(() => {
    console.log('useEffect called');
    setList(['1', '2', '3']);
  }, []);

  return (
    <div className="App">
      <div>
        <a href="https://reactjs.org" target="_blank" rel="noreferrer">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Rspack + React + TypeScript</h1>
      <div className="card">
        <button type="button" onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
      </div>
      <MyUpload
        onChange={fileChange}
        showFileList={fileList}
        // onRemove={onFileRemove}
        multiple={true}
        maxCount={500}
        fileSpan={8}
        listType="picture"
        accept={'.jpg,.jpeg,.png'}
      >
        <div>
          <PlusOutlined />
          <div style={{ marginTop: 8 }}>Upload</div>
        </div>
      </MyUpload>
      <p className="read-the-docs">
        Click on the Rspack and React logos to learn more
      </p>
      <div>
        <p style={{ color: 'red' }}>List Set Test</p>
        {list.map((item, index) => {
          return <div key={index}>{item}</div>;
        })}
      </div>
      <ContextError />
      <KeyTest />
      <PropsTest
        hello={123}
        name={'addy'}
        lastName={'coll'}
        className={'shift'}
      />
      <ContextTest />
      <UpdatedHookTestComp />
    </div>
  );
}

export default App;
