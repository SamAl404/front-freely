import { Card, CardContent } from "@/components/ui/card";
import { Button } from "../ui/button";
import { MessageCircle } from "lucide-react";

type SidebarProps = {
  rate?: number;
};

export default function Sidebar({ rate = 50 }: SidebarProps) {
  return (
    <div className="space-y-6">
      <Card>
        <CardContent className="p-6">
          <div className="text-center mb-6">
            <p className="text-lg font-semibold text-foreground">
              Talk with your next freelancer
            </p>
          </div>
          <div className="text-center mb-6">
            <p className="text-3xl font-bold text-green-700">${rate}/hr</p>
            <p className="text-sm text-muted-foreground">Hourly Rate</p>
          </div>
          <div className="space-y-3 mb-6">
            <Button className="w-full gap-2" size="lg">
              <MessageCircle className="h-4 w-4" />
              Contact
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
