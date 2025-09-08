import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useTheme } from '@/contexts/ThemeContext';
import { 
  Search,
  Filter,
  Settings,
  Moon,
  Sun,
  Monitor,
  MoreHorizontal
} from 'lucide-react';

interface HeaderProps {
  /** Additional CSS classes */
  className?: string;
  /** Current active view */
  activeView: string;
  /** Current search query */
  searchQuery?: string;
  /** Search query change handler */
  onSearchChange?: (query: string) => void;
  /** Filter change handler */
  onFiltersChange?: (filters: any) => void;
}

/**
 * Theme toggle button component
 */
function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  const themeOptions = [
    {
      label: 'Light',
      value: 'light' as const,
      icon: Sun
    },
    {
      label: 'Dark',
      value: 'dark' as const,
      icon: Moon
    },
    {
      label: 'System',
      value: 'system' as const,
      icon: Monitor
    }
  ];

  const currentTheme = themeOptions.find(option => option.value === theme);
  const CurrentIcon = currentTheme?.icon || Monitor;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="icon">
          <CurrentIcon className="h-4 w-4" />
          <span className="sr-only">Toggle theme</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuLabel>Theme</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {themeOptions.map((option) => {
          const Icon = option.icon;
          return (
            <DropdownMenuItem
              key={option.value}
              onClick={() => setTheme(option.value)}
              className={cn(
                "flex items-center gap-2",
                theme === option.value && "bg-accent"
              )}
            >
              <Icon className="h-4 w-4" />
              {option.label}
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

/**
 * View title component
 */
function ViewTitle({ view }: { view: string }) {
  const titles: Record<string, { title: string; description: string }> = {
    all: { 
      title: 'All Tasks', 
      description: 'Manage all your tasks in one place' 
    },
    today: { 
      title: 'Today', 
      description: 'Tasks scheduled for today' 
    },
    upcoming: { 
      title: 'Upcoming', 
      description: 'Tasks scheduled for upcoming days' 
    },
    completed: { 
      title: 'Completed', 
      description: 'Tasks you have completed' 
    }
  };

  const { title, description } = titles[view] || titles.all;

  return (
    <div>
      <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
  );
}

/**
 * Modern header component with search, filters, and theme toggle
 */
export function Header({
  className,
  activeView,
  searchQuery = '',
  onSearchChange,
  onFiltersChange
}: HeaderProps) {
  return (
    <header className={cn(
      "border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60",
      className
    )}>
      <div className="flex items-center justify-between px-6 py-4">
        {/* Left: Title */}
        <ViewTitle view={activeView} />

        {/* Right: Actions */}
        <div className="flex items-center gap-3">
          {/* Search */}
          <div className="relative w-64">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search tasks..."
              value={searchQuery}
              onChange={(e) => onSearchChange?.(e.target.value)}
              className="pl-9"
            />
          </div>

          {/* Filters */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="icon">
                <Filter className="h-4 w-4" />
                <span className="sr-only">Filters</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuLabel>Filter by Status</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => onFiltersChange?.({ completed: undefined })}>
                All Tasks
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onFiltersChange?.({ completed: false })}>
                Active Tasks
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onFiltersChange?.({ completed: true })}>
                Completed Tasks
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuLabel>Sort by</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => onFiltersChange?.({ sortBy: 'createdAt', sortOrder: 'desc' })}>
                Newest First
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onFiltersChange?.({ sortBy: 'createdAt', sortOrder: 'asc' })}>
                Oldest First
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onFiltersChange?.({ sortBy: 'dueDate', sortOrder: 'asc' })}>
                Due Date
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onFiltersChange?.({ sortBy: 'title', sortOrder: 'asc' })}>
                Alphabetical
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Theme Toggle */}
          <ThemeToggle />

          {/* More Options */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="icon">
                <MoreHorizontal className="h-4 w-4" />
                <span className="sr-only">More options</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>
                <Settings className="mr-2 h-4 w-4" />
                Settings
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}