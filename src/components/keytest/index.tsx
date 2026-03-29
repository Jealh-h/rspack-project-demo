import React from 'react';

export const KeyTest: React.FC<Record<string, unknown>> = () => {
  const [singleCompKey, setSingleCompKey] = React.useState(1);
  const [list, setList] = React.useState([1, 2, 3, 4, 5]);

  const updateRandomIndex = () => {
    const randindex = parseInt(`${Math.random() * 5}`);
    const newList = [...list];
    newList[randindex] = randindex + 6;
    setList(newList);
  };

  return (
    <div>
      <button
        onClick={() => {
          setSingleCompKey((p) => p + 1);
        }}
      >
        update single child key
      </button>
      <button onClick={updateRandomIndex}>update rand list item</button>
      <SingleChild key={singleCompKey} />

      {/* 更新父节点 state 【会】导致子节点重复渲染 */}
      {list.map((i) => {
        return <ListItem key={i} index={i} />;
      })}

      {/* 更新父节点 state 【会】导致子节点重复渲染 */}
      <div key="second">
        {list.map((i) => {
          return <ListItem key={i} index={i} withKeyWrapper />;
        })}
      </div>

      {/* memo优化、更新父节点 state 【不会】导致子节点重复渲染 */}
      {list.map((i) => {
        return <ListItemWithMemo key={i} index={i} />;
      })}
    </div>
  );
};
const SingleChild = () => {
  console.log('>>> single child render');
  return <>single child</>;
};

const ListItem = (props) => {
  console.log('render index', JSON.stringify(props));
  return <div>{JSON.stringify(props)}</div>;
};

const ListItemWithMemo = React.memo(
  (props) => {
    console.log('render index with memo', JSON.stringify(props));
    return <div>{JSON.stringify(props)}</div>;
  },
  (pre, next) => {
    console.log(pre.index === next.index);
    // 获取不到 key，使用其他 props 进行判断
    return pre.index === next.index;
  },
);
ListItemWithMemo.displayName = 'ListItemWithMemo';
