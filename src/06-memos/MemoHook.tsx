import { useCallback, useState } from 'react'
import { MyTitle } from './ui/MyTitle'
import { MySubTitle } from './ui/MySubTitle';

export const MemoHook = () => {

  const [title, setTitle] = useState('hola');
  const [subTitle, setSubTitle] = useState('mundo');

  const handleMyAPICall = useCallback(() => {
    console.log('Called to API', subTitle);
  }, [subTitle]);

  return (
    <div className="bg-gradient flex flex-col gap-4">
      <h1 className="text-2xl font-thin text-white">MemoApp</h1>
      <MyTitle title={title} />

      <MySubTitle subtitle={subTitle} callMyApi={handleMyAPICall} />

      <button
        onClick={() => setTitle('hello, ' + new Date().getTime())}
        className="bg-blue-500 text-white px-4 py-2 rounded-md cursor-pointer">
        Change title
      </button>
      <button
        onClick={() => setSubTitle('world')}
        className="bg-blue-500 text-white px-4 py-2 rounded-md cursor-pointer">
        Change subtitle
      </button>
    </div>
  )
}
