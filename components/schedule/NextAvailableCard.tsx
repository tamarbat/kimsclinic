import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface NextAvailableCardProps {
  label: string;
  onViewDay: () => void;
}

export const NextAvailableCard = ({ label, onViewDay }: NextAvailableCardProps) => (
  <Card className="bg-brand/5">
    <CardHeader>
      <p className="text-sm font-semibold text-brand">Next Available</p>
      <p className="text-2xl font-semibold text-foreground">{label}</p>
    </CardHeader>
    <CardContent>
      <Button size="sm" variant="outline" onClick={onViewDay}>
        View day
      </Button>
    </CardContent>
  </Card>
);
