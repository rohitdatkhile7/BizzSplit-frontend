import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Label } from '@/components/ui/Label';
import { useAppDispatch } from '@/redux/hooks';
import { setCredentials } from '@/redux/slices/authSlice';
import { toast } from 'react-hot-toast';

export const Login = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [isLoading, setIsLoading] = useState(false);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const onSubmit = async (data: any) => {
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      if (data.email === 'admin@system.com' && data.password === 'password') {
        dispatch(setCredentials({
          user: { id: '1', name: 'Super Admin', email: data.email, role: 'Super Admin', permissions: [] },
          token: 'fake-jwt-token'
        }));
        toast.success('Logged in successfully');
        navigate('/dashboard');
      } else {
        toast.error('Invalid credentials (use admin@system.com / password)');
      }
      setIsLoading(false);
    }, 1000);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className='text-2xl font-semibold text-center'>Wellcome Back!</CardTitle>
        <CardDescription className='text-center'>Please enter your credentials to login</CardDescription>
      </CardHeader>
      <form onSubmit={handleSubmit(onSubmit)}>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <Label htmlFor="email">Email</Label>
            <Input 
              id="email" 
              type="email" 
              placeholder="admin@system.com" 
              {...register('email', { required: 'Email is required' })} 
              error={errors.email?.message as string}
            />
          </div>
          <div className="space-y-4">
              <Label htmlFor="password">Password</Label>
            <Input 
              id="password" 
              type="password" 
              placeholder="password"
              {...register('password', { required: 'Password is required' })} 
              error={errors.password?.message as string}
            />
          </div>
        </CardContent>
        <CardFooter>
          <Button className="w-full" type="submit" isLoading={isLoading}>
            Sign In
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
};
