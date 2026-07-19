import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Users, Building2, Package, ShoppingCart } from 'lucide-react';
import { cn } from '@/lib/utils';

export const Dashboard = () => {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Overview</h2>
        <p className="text-muted-foreground mt-1">Check your key metrics and activity.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <StatsCard title="Total Orders" value="$14,085" icon={ShoppingCart} trend="↘ 10% vs last month" variant="dark" />
        <StatsCard title="Total Customers" value="1,222" icon={Users} trend="↗ +79% this month" variant="primary" />
        <StatsCard title="Total Revenue" value="$89,649" icon={Building2} trend="↗ +21% vs last month" />
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4 border-none shadow-sm">
          <CardHeader>
            <CardTitle>Sales Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[320px] flex items-center justify-center border-2 border-dashed border-muted rounded-xl text-muted-foreground bg-muted/30">
              Bar Chart Placeholder (e.g. Recharts)
            </div>
          </CardContent>
        </Card>
        
        <Card className="col-span-3 border-none shadow-sm">
          <CardHeader>
            <CardTitle>Top Categories</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[320px] flex flex-col items-center justify-center space-y-4 text-muted-foreground">
               <div className="w-40 h-40 rounded-full border-[16px] border-primary/20 border-t-primary border-r-zinc-800"></div>
               <p>Pie Chart Placeholder</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

const StatsCard = ({ title, value, icon: Icon, trend, variant = 'default' }: any) => {
  const isDark = variant === 'dark';
  const isPrimary = variant === 'primary';

  return (
    <Card className={cn(
      "border-none shadow-sm flex flex-col justify-between overflow-hidden relative",
      isDark ? "bg-[#18181b] text-zinc-50" : "",
      isPrimary ? "bg-[#ff5722] text-white" : ""
    )}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
        <CardTitle className={cn(
          "text-sm font-medium",
          isDark ? "text-zinc-400" : isPrimary ? "text-white/90" : "text-muted-foreground"
        )}>{title}</CardTitle>
        <Icon className={cn(
          "h-5 w-5",
          isDark ? "text-zinc-500" : isPrimary ? "text-white/80" : "text-muted-foreground"
        )} />
      </CardHeader>
      <CardContent>
        <div className="text-4xl font-semibold tracking-tight">{value}</div>
        <p className={cn(
          "text-xs mt-2 font-medium flex items-center gap-1",
          isDark ? "text-zinc-400" : isPrimary ? "text-white/90" : "text-green-600"
        )}>{trend}</p>
        
        {/* Decorative elements to mimic the screenshot */}
        {isDark && (
          <div className="mt-6 h-12 w-full flex items-end justify-between space-x-1 opacity-80">
            {[30, 40, 25, 50, 45, 60, 40, 70, 50, 80, 40, 60].map((v, i) => (
               <div key={i} className={cn("w-full rounded-t-sm", i === 9 ? "bg-zinc-300" : "bg-zinc-700")} style={{ height: `${v}%` }}></div>
            ))}
          </div>
        )}
        {isPrimary && (
          <div className="mt-6 h-12 w-full flex flex-col justify-end">
            <div className="flex justify-between text-xs mb-1.5 font-medium">
               <span>23% Men</span>
               <span>77% Women</span>
            </div>
            <div className="w-full h-3 bg-white/30 rounded-full overflow-hidden flex">
               <div className="bg-white h-full" style={{ width: '23%' }}></div>
               <div className="bg-[#18181b] h-full" style={{ width: '77%' }}></div>
            </div>
          </div>
        )}
        {!isDark && !isPrimary && (
          <div className="mt-6 h-12 w-full flex items-end justify-between space-x-1 opacity-80">
            {[40, 30, 60, 45, 70, 50, 40, 65, 80, 55, 40].map((v, i) => (
               <div key={i} className={cn("w-full rounded-t-sm", i === 8 ? "bg-[#18181b]" : "bg-zinc-200")} style={{ height: `${v}%` }}></div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
