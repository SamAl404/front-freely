import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import ProfileHeader from "@/components/freelancer/profile-header";
import Languages from "@/components/freelancer/languages";
import Skills from "@/components/freelancer/skills";
import Sidebar from "@/components/freelancer/sidebar";

const getFreelancerData = async (id: string) => {
  try {
    const res = await fetch(`http://localhost:8080/api/freelancers/${id}`, {
      method: "GET",
      cache: "no-store",
    });

    if (!res.ok) {
      throw new Error(
        `Failed to fetch freelancer: ${res.status} ${res.statusText}`
      );
    }

    const data = await res.json();
    return data;
  } catch (err) {
    console.error("Error fetching freelancer:", err);
    return null;
  }
};

export default async function FreelancerProfile({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const freelancer = await getFreelancerData(id);

  if (!freelancer) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">
            Freelancer Not Found
          </h1>
          <Link
            href="/freelancer"
            className="text-green-700 hover:text-green-800"
          >
            Back to Freelancers
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b bg-card">
        <div className="max-w-6xl mx-auto -px-4 py-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-foreground hover:text-green-700 transition-colors"
          >
            <ChevronLeft className="h-4 w-4" />
            <span>Back to Home</span>
          </Link>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-6">
            <ProfileHeader freelancer={freelancer} />
            <Skills skills={freelancer.skills || []} />
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            <Sidebar rate={freelancer.hourlyRate} />
            <Languages languages={freelancer.languages || []} />
          </div>
        </div>
      </div>
    </div>
  );
}
