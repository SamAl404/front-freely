import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

type SkillsProps = {
  skills: string[];
};

export default function Skills({ skills }: SkillsProps) {
  return (
    <Card>
      <CardContent className="p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">
          Skills & Expertise
        </h3>
        <div className="flex flex-wrap gap-2">
          {skills.length > 0 ? (
            skills.map((skill) => (
              <Badge
                key={skill}
                variant="secondary"
                className="bg-green-700 text-white hover:bg-green-800"
              >
                {skill}
              </Badge>
            ))
          ) : (
            <p className="text-muted-foreground">No skills listed</p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
