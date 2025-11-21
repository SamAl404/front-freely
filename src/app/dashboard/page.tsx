import DashboardSidebar from "@/components/dashboard/dashboard-sidebar";
import DashboardHeader from "@/components/dashboard/dashboard-header";
import ProjectCard from "@/components/dashboard/project-card";

const getUserProjects = async () => {
  try {
    // TODO: Replace with actual user ID from auth context
    const res = await fetch("http://localhost:8080/api/projects/user/1", {
      method: "GET",
      cache: "no-store",
    });

    if (!res.ok) {
      throw new Error(
        `Failed to fetch projects: ${res.status} ${res.statusText}`
      );
    }

    const data = await res.json();
    return Array.isArray(data) ? data : [];
  } catch (err) {
    console.error("Error fetching projects:", err);
    return [];
  }
};

export default async function Dashboard() {
  const projects = await getUserProjects();

  // Calculate stats
  const totalProjects = projects.length;
  const pending = projects.filter((p) => p.status === "PENDING").length;
  const inProgress = projects.filter((p) => p.status === "IN_PROGRESS").length;
  const completed = projects.filter((p) => p.status === "COMPLETED").length;

  return (
    <div className="flex min-h-screen bg-background">
      {/* Sidebar */}
      <DashboardSidebar />

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <DashboardHeader totalProjects={totalProjects} />

        {/* Stats Cards */}
        <div className="px-8 py-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-card rounded-lg p-6 border border-border">
              <p className="text-sm text-muted-foreground mb-2">Total Projects</p>
              <p className="text-3xl font-bold text-foreground">{totalProjects}</p>
            </div>
            <div className="bg-card rounded-lg p-6 border border-border">
              <p className="text-sm text-muted-foreground mb-2">Pending</p>
              <p className="text-3xl font-bold text-yellow-600">{pending}</p>
            </div>
            <div className="bg-card rounded-lg p-6 border border-border">
              <p className="text-sm text-muted-foreground mb-2">In Progress</p>
              <p className="text-3xl font-bold text-blue-600">{inProgress}</p>
            </div>
            <div className="bg-card rounded-lg p-6 border border-border">
              <p className="text-sm text-muted-foreground mb-2">Completed</p>
              <p className="text-3xl font-bold text-green-600">{completed}</p>
            </div>
          </div>

          {/* Projects List */}
          <div className="space-y-4">
            {projects.length === 0 ? (
              <div className="bg-card rounded-lg p-12 border border-border text-center">
                <p className="text-muted-foreground text-lg">
                  No projects found. Start by creating a new project!
                </p>
              </div>
            ) : (
              projects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
