import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

type DashboardHeaderProps = {
  totalProjects: number;
};

export default function DashboardHeader({ totalProjects }: DashboardHeaderProps) {
  return (
    <div className="bg-card border-b border-border px-8 py-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            Manage your projects and tasks
          </p>
        </div>
      </div>
      
      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input
            type="text"
            placeholder="Search projects..."
            className="pl-10"
          />
        </div>
      </div>
    </div>
  );
}
