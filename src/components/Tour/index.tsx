import { useEffect, useState } from 'react';
import { Joyride, useJoyride } from 'react-joyride';
import type { Step, EventHandler, TooltipRenderProps } from 'react-joyride';
import { SimpleTour } from './tour-simple';
import { useSetState } from 'react-use';

interface State {
  run: boolean;
  sidebarOpen: boolean;
  stepIndex: number;
}

const Tour: React.FC = () => {
  const [steps, setSteps] = useState<Step[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [{ run, sidebarOpen, stepIndex }, setState] = useSetState<State>({
    run: false,
    sidebarOpen: false,
    stepIndex: 0,
  });
  //   const { controls, step } = useJoyride({
  //     steps: steps,
  //     continuous: false,
  //   });

  const start = () => {
    setState((state) => ({
      run: true,
      stepIndex: state.stepIndex !== 0 ? state.stepIndex : 0,
    }));
  };

  const next = () => {
    setState((state) => ({ stepIndex: state.stepIndex + 1, run: true }));
    // controls.next();
  };

  const stop = () => [setState({ run: false })];

  const handleJoyrideCallback: EventHandler = (data) => {
    console.log('>>>', data);
    const { action, index, status, type } = data;

    if (action === 'close') {
      setState({ run: false, stepIndex: index });
      return;
    }

    if (status === 'finished') {
      setState({ run: false, stepIndex: 0 });
    }

    // if (([STATUS.FINISHED, STATUS.SKIPPED] as string[]).includes(status)) {
    //   // Need to set our running state to false, so we can restart if we click start again.
    //   setState({ run: false, stepIndex: 0 });
    // } else if (([EVENTS.STEP_AFTER, EVENTS.TARGET_NOT_FOUND] as Events[]).includes(type)) {
    //   const nextStepIndex = index + (action === ACTIONS.PREV ? -1 : 1);

    //   if (sidebarOpen && index === 0) {
    //     setTimeout(() => {
    //       setState({ run: true });
    //     }, 400);
    //   } else if (sidebarOpen && index === 1) {
    //     setState({
    //       run: false,
    //       sidebarOpen: false,
    //       stepIndex: nextStepIndex,
    //     });

    //     setTimeout(() => {
    //       setState({ run: true });
    //     }, 400);
    //   } else if (index === 2 && action === ACTIONS.PREV) {
    //     setState({
    //       run: false,
    //       sidebarOpen: true,
    //       stepIndex: nextStepIndex,
    //     });

    //     setTimeout(() => {
    //       setState({ run: true });
    //     }, 400);
    //   } else {
    //     // Update state to advance the tour
    //     setState({
    //       sidebarOpen: false,
    //       stepIndex: nextStepIndex,
    //     });
    //   }
    // }
  };

  const fetchSteps = () => {
    return new Promise<Step[]>((resolve) => {
      setTimeout(() => {
        resolve([
          {
            target: '.my-first-step',
            content: 'This is the first step of the tour.',
            skipBeacon: true,
            placement: 'center',
          },
          {
            target: '.my-second-step',
            content: 'This is the second step of the tour.',
            skipBeacon: true,
            placement: 'right-start',
          },
          {
            target: '.my-third-step',
            content: 'This is the third step of the tour.',
            skipBeacon: true,
            placement: 'right-end',
          },
        ]);
      }, 1000);
    });
  };

  useEffect(() => {
    setLoading(true);
    fetchSteps()
      .then((steps) => {
        setSteps(steps);
      })
      .finally(() => {
        console.log('Steps loaded');
        setLoading(false);
      });
  }, []);

  return (
    <div>
      <SimpleTour />
      <div>
        {loading ? 'loading...' : <button onClick={start}>Start Tour</button>}
        {steps.length > 0 && <button onClick={next}>Next Step</button>}
      </div>
      {steps.map((step, index) => (
        <span
          key={index}
          // @ts-ignore
          className={`${step?.target?.split('.').slice(-1)[0]} my-step`}
        >
          {step.content}
        </span>
      ))}
      <Joyride
        run={run}
        tooltipComponent={(tprops) => (
          <ToolTip {...tprops} next={next} start={start} stop={stop} />
        )}
        onEvent={handleJoyrideCallback}
        // callback={handleJoyrideCallback}
        // debug
        continuous={true}
        stepIndex={stepIndex}
        options={{
          scrollDuration: 100,
        }}
        steps={steps}
      />
    </div>
  );
};

interface ControlProps {
  //   controls: ReturnType<typeof useJoyride>['controls'];
  next: () => void;
  stop: () => void;
  start: () => void;
}

const ToolTip: React.FC<TooltipRenderProps & ControlProps> = (props) => {
  const { step, closeProps, next, stop } = props;
  // 可中断 next 事件，做一些异步操作
  //   const next = () => {
  //     if (step.content === 'This is the second step of the tour.') {
  //       controls.stop();
  //       setTimeout(() => {
  //         controls.start();
  //       }, 1000);
  //       return;
  //     }
  //     controls.next();
  //   };
  const handleNext = () => {
    if (step.content === 'This is the second step of the tour.') {
      stop();
      setTimeout(() => {
        next();
      }, 1000);
      return;
    }
    next();
  };
  return (
    <div>
      {step.content && <div>{step.content}</div>}
      <button onClick={() => handleNext()}>next</button>
      <button {...closeProps}>close</button>
    </div>
  );
};

export default Tour;
