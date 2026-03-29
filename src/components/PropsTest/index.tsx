import React from 'react';
import './index.css';

export const PropsTest: React.FC<Record<string, unknown>> = (props) => {
  return (
    <>
      hello formatter test component {JSON.stringify(props)}
      <div className="widthTest">wode1 天啊</div>
    </>
  );
};
