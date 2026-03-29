const timeline = () => {
  // 存储动画步骤的数组
  const timelineArray = [];
  // 标记已经开始执行
  let running = false;

  const runPromise = () => {
    running = true;
    const runNext = timelineArray.shift();
    runNext && runNext().then(runPromise);
  };
  return {
    to: (config) => {
      const { duration } = config || {};

      const animationPromiseCreater = () => {
        return new Promise((resolve) => {
          setTimeout(() => {
            resolve();
            console.log('Animation step completed');
          }, duration || 0);
        });
      };
      timelineArray.push(animationPromiseCreater);

      if (!running) {
        runPromise();
      }
    },
  };
};

const tl = timeline();
tl.to({ duration: 1000 });
tl.to({ duration: 2000 });
tl.to({ duration: 1500 });
