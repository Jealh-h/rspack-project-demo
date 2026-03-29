import React, { useEffect, useState, useRef } from 'react';
export const useUpdate = () => {
  const renderTimeRef = useRef(+new Date());
  const isFirstRender = useRef(true);

  //   useEffect(() => {

  //   }, [renderTimeRef.current]);
  console.log('>>>', isFirstRender.current);
  if (isFirstRender.current) {
    isFirstRender.current = false;
    return;
  } else {
    console.log('updated');
  }
};

export const UpdatedHookTestComp = () => {
  const [list, setList] = useState<string[]>([]);
  useUpdate();

  const setTest = () => {
    console.log('list called', list);
    const newData = JSON.parse(JSON.stringify(list));
    const randomIndex = Math.floor(Math.random() * newData.length);
    newData[randomIndex] = `Updated Item ${Math.random().toFixed(2)}`; // Update a random item in the list with a random value
    console.log('newData', newData); // Log the updated list to see the changes
    // Update the state with the
    setList(newData);
  };

  return (
    <>
      <div>
        <p style={{ color: 'red' }}>List Set Test</p>
        {list.map((item, index) => {
          return <div key={index}>{item}</div>;
        })}
      </div>
      <button onClick={setTest}>Update List hook test</button>
      <p>Click the button to update a random item in the list.</p>
      <p>Current List: {JSON.stringify(list)}</p>
      <p>Check console for updates.</p>
      <p>Note: This component is a placeholder for testing state updates.</p>
      <p>
        Make sure to check the console for the logged output of the updated
        list.
      </p>
    </>
  );
};
