import DiseaseAnalytics from "./DiseaseAnalytics";
import { ScrollArea } from "./ui/scroll-area";

export default function Dashboard() {
  return (
    <div className="space-y-6">
      {/* Health Surveillance Dashboard - Single Combined Component */}
      <ScrollArea className="overflow-hidden">
        <DiseaseAnalytics />
      </ScrollArea>
    </div>
  );
}
