import { Card, CardContent } from "@/components/ui/card";
import { Users } from "lucide-react";

type LanguagesProps = {
  languages: string[];
};

export default function Languages({ languages }: LanguagesProps) {
  return (
    <Card>
      <CardContent className="p-6">
        <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
          <Users className="h-5 w-5" />
          Languages
        </h3>
        <div className="space-y-2">
          {languages.length > 0 ? (
            languages.map((language) => (
              <div key={language} className="text-sm text-foreground">
                {language}
              </div>
            ))
          ) : (
            <p className="text-sm text-muted-foreground">No languages listed</p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
