import { UserContext } from '@/09-useContext/context/UserContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { use, useContext, useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router';
import { toast } from 'sonner';

export const LoginPage = () => {
  const { login } = useContext(UserContext);
  const [userId, setUserId] = useState('');

  const navigation = useNavigate();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = login(+userId);
    console.log({ result });

    if (!result) {
      toast.error('User not found');
    }

    navigation('/profile');

  }

  return (
    <div className="flex flex-col items-center min-h-screen">
      <h1 className="text-4xl font-bold">Login</h1>
      <hr />
      <form onSubmit={handleSubmit} className="flex flex-col gap-2 my-10">
        <Input
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
          type='number'
          placeholder='User ID'
        />
        <Button className="bg-amber-200 text-black hover:bg-white mt-3" type='submit'>Login</Button>
      </form>

      <Link to='/about'>
        <Button variant='ghost'>
          Return About
        </Button>
      </Link>
    </div>
  )
}
