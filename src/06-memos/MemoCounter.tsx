import { useCounter } from '@/hooks/useCounter';
import { useMemo } from 'react';

const heavyStuff = (iterationNumber: number) => {
  console.time('heavy_stuff_started');


  for (let i = 0; i < iterationNumber; i++) {
    console.log('here we go...');
  }

  console.timeEnd('heavy_stuff_started');

  return `${iterationNumber} iteraciones realizadas`;
}

export const MemoCounter = () => {

  const { increment, counter } = useCounter(40_000);
  const { increment: increment2, counter: counter2 } = useCounter(40_0000);

  const myHeavyValue = useMemo(() => {
    return heavyStuff(counter)
  }, [counter]);

  return (
    <div className="bg-gradient flex flex-col gap-4">
      <h1>{ }</h1>
      <h1 className="text-2xl font-bold">Memo - useMemo - {myHeavyValue}</h1>
      <hr />
      <h4>
        Counter: {counter}
      </h4>
      <h4>
        Counter: {counter2}
      </h4>
      <button onClick={increment} className="bg-blue-500 text-white px-4 rounded-md py-2 cursor-pointer">
        +1 - Counter 1
      </button>
      <button onClick={increment2} className="bg-blue-500 text-white px-4 rounded-md py-2 cursor-pointer">
        +1 - Counter 2
      </button>
    </div>
  )
}
