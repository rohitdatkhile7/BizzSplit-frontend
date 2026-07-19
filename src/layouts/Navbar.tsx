import { Menu, Search, Bell } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { useAppDispatch } from '@/redux/hooks';
import { logout } from '@/redux/slices/authSlice';
import { Button } from '@/components/ui/Button';

export const Navbar = () => {
  const { user } = useAuth();
  const dispatch = useAppDispatch();

  return (
    <header className="sticky top-0 z-10 flex h-16 flex-shrink-0 bg-card border-b border-border">
      <div className="flex flex-1 items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex flex-1 items-center">
          <Button variant="ghost" size="icon" className="md:hidden mr-2">
            <Menu className="h-5 w-5" />
          </Button>
          <div className="w-full max-w-xs relative hidden sm:block">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <input
              type="search"
              placeholder="Search..."
              className="w-full bg-muted rounded-md pl-9 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <Button variant="ghost" size="icon">
            <Bell className="h-5 w-5 text-muted-foreground" />
          </Button>
          <div className="flex items-center space-x-4">
            <span className="text-sm font-medium text-foreground">{user?.name}</span>
            <Button variant="outline" size="sm" onClick={() => dispatch(logout())}>
              Logout
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};
