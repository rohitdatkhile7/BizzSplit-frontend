import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { NAVIGATION_ITEMS } from '@/constants/navigation';
import { useAuth } from '@/hooks/useAuth';
import { hasPermission } from '@/utils/permissions';
import { PanelLeftClose, PanelLeftOpen, Hexagon } from 'lucide-react';

export const Sidebar = () => {
  const { pathname } = useLocation();
  const { user } = useAuth();
  const [isCollapsed, setIsCollapsed] = useState(false);

  const filteredNavigation = NAVIGATION_ITEMS.filter(item => 
    !item.permission || hasPermission(user, item.permission)
  );

  return (
    <div 
      className={cn(
        "flex h-full flex-col bg-card border-r border-border transition-all duration-300 ease-in-out shadow-sm",
        isCollapsed ? "w-20" : "w-64"
      )}
    >
      <div className={cn("flex h-20 items-center border-b border-border transition-all", isCollapsed ? "justify-center px-0" : "justify-between px-6")}>
        {!isCollapsed && (
          <div className="flex items-center gap-2 text-foreground font-black text-xl tracking-widest uppercase">
            <Hexagon className="h-6 w-6 text-foreground fill-foreground" />
            <span>BIZZSPLIT</span>
          </div>
        )}
        <button 
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="p-1.5 rounded-md text-muted-foreground hover:bg-muted hover:text-foreground transition-colors focus:outline-none"
        >
          {isCollapsed ? <PanelLeftOpen className="h-5 w-5" /> : <PanelLeftClose className="h-5 w-5" />}
        </button>
      </div>
      <nav className="flex-1 space-y-2 px-3 py-6 overflow-y-auto">
        {filteredNavigation.map((item) => {
          const isActive = pathname.startsWith(item.href);
          return (
            <Link
              key={item.name}
              to={item.href}
              title={isCollapsed ? item.name : undefined}
              className={cn(
                "group flex items-center rounded-xl py-3 font-medium transition-colors",
                isCollapsed ? "justify-center px-0" : "px-4",
                isActive 
                  ? "bg-muted text-primary" 
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              <item.icon className={cn(
                "flex-shrink-0 transition-colors",
                isCollapsed ? "h-6 w-6" : "mr-4 h-5 w-5",
                isActive ? "text-primary" : "text-muted-foreground group-hover:text-foreground"
              )} />
              {!isCollapsed && <span>{item.name}</span>}
            </Link>
          );
        })}
      </nav>
    </div>
  );
};
