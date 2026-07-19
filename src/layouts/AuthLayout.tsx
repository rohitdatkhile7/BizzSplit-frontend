import { Hexagon } from 'lucide-react';
import { Outlet } from 'react-router-dom';

export const AuthLayout = () => {
  return (
    <div className="min-h-screen bg-muted flex flex-col justify-center items-center p-4">
      <div className="w-full max-w-md">
        <div className="mb-8 flex flex-col items-center">
          <div className="flex items-center gap-2 text-foreground font-black text-xl tracking-widest uppercase">
            <Hexagon className="h-8 w-8 text-foreground fill-foreground" />
            <span>BIZZSPLIT</span>
          </div>
        </div>
        <Outlet />
      </div>
    </div>
  );
};
