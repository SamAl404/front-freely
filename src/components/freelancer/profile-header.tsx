import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

type ProfileHeaderProps = {
  freelancer: {
    name: string;
    career: string;
    description: string;
    avatar?: string;
  };
};

export default function ProfileHeader({ freelancer }: ProfileHeaderProps) {
  const initials = freelancer.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();

  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex flex-col sm:flex-row gap-6">
          <Avatar className="h-24 w-24 mx-auto sm:mc-0">
            <AvatarImage
              src={freelancer.avatar || "/profile-circle.svg"}
              alt={freelancer.name}
            />
            <AvatarFallback className="text-2xl">{initials}</AvatarFallback>
          </Avatar>
          <div className="flex-1 text-center sm:text-left">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
              <div>
                <h1 className="text-2xl font-bold text-foreground">
                  {freelancer.name}
                </h1>
                <p className="text-lg text-muted-foreground mt-1">
                  {freelancer.career}
                </p>

                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 mt-3 text-sm text-muted-foreground"></div>
              </div>
            </div>

            <p className="text-foreground mt-4 leading-relaxed">
              {freelancer.description}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
