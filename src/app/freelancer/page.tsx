import Navbar from "@/components/navbar";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@radix-ui/react-avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const getAllFreelancers = async () => {
  try {
    const res = await fetch("http://localhost:8080/api/freelancers/cards", {
      method: "GET",
      cache: "no-store",
    });

    if (!res.ok) {
      throw new Error(
        `Failed to fetch freelancers: ${res.status} ${res.statusText}`
      );
    }

    const data = await res.json();
    return Array.isArray(data) ? data : [];
  } catch (err) {
    console.error("Error fetching freelancers:", err);
    return [];
  }
};

export default async function FreelancersPage() {
  const freelancers = await getAllFreelancers();

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      

      {/* Freelancers Grid */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-foreground">
              All Freelancers ({freelancers.length})
            </h2>
          </div>

          {freelancers.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-muted-foreground text-lg">
                No freelancers found. Check back soon!
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {freelancers.map((freelancer) => (
                <Card
                  key={freelancer.id}
                  className="hover:shadow-lg transition-shadow duration-300 border-border p-0"
                >
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4 mb-4">
                      <Avatar className="h-16 w-16">
                        <AvatarImage
                          src={freelancer.avatar || "/profile-circle.svg"}
                          alt={freelancer.name}
                        />
                        <AvatarFallback>
                          {freelancer.name
                            .split(" ")
                            .map((name: string) => name[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <h4 className="font-semibold text-foreground text-lg">
                          {freelancer.name}
                        </h4>
                        <p className="text-muted-foreground">
                          {freelancer.career}
                        </p>
                      </div>
                    </div>
                    <p className="text-muted-foreground text-sm mb-4">
                      {freelancer.description}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {freelancer.skills.map((skill: string) => (
                        <Badge
                          key={skill}
                          variant="secondary"
                          className="bg-green-700 text-white text-sm font-medium hover:bg-green-800"
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>

                    <Link href={`/freelancer/${freelancer.id}`}>
                      <Button className="bg-primary w-full text-primary-foreground hover:bg-primary/90">
                        View Profile
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
