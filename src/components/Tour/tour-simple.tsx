import { useEffect } from 'react';
import { useJoyride } from 'react-joyride';

const steps = [
  { target: '[data-step="1"]', content: 'First step' },
  { target: '[data-step="X"]', content: 'Second step is missing' },
  { target: '[data-step="3"]', content: 'Third step' },
];

export function SimpleTour() {
  const { controls, failures, on, state, Tour } = useJoyride({
    continuous: true,
    steps,
  });

  useEffect(() => {
    return on('tour:end', () => {
      console.log('The tour has ended');
    });
  }, [on]);

  useEffect(() => {
    if (failures?.length) {
      console.log(failures?.at(-1));
    }
  }, [failures]);

  return (
    <div>
      <div data-step="1">Step 1</div>
      <div data-step="3">Step 3</div>
      <button onClick={() => controls.start()} type="button">
        Start Tour
      </button>
      <p>Status: {state.status}</p>
      {Tour}
    </div>
  );
}
