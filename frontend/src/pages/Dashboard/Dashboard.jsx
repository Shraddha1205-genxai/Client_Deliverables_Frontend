import { AlertTriangle, CheckCircle2, Clock, Folder, TrendingUp } from "lucide-react";
import BarChart from "../../components/charts/BarChart";
import DeadlineWidget from "../../components/dashboard/DeadlineWidget";
import KPIWidget from "../../components/dashboard/KPIWidget";
import RecentActivity from "../../components/dashboard/RecentActivity";
import MainLayout from "../../layouts/MainLayout";

const metrics = [
  { title: "Total Deliverables", value: "148", icon: Folder, tone: "primary", badge: <><TrendingUp size={12} /> +12%</>, description: "Monthly progress indicator benchmark" },
  { title: "Pending Deliverables", value: "42", icon: Clock, tone: "warning", badge: "In continuous active workflows", progress: 45 },
  { title: "Completed Deliverables", value: "98", icon: CheckCircle2, tone: "success", badge: "Target Achieved", progress: 82 },
  { title: "Delayed Deliverables", value: "8", icon: AlertTriangle, tone: "danger", badge: "Action Required", description: "Requires critical allocation adjustment" },
];

export default function Dashboard() {
  return (
    <MainLayout>
      <div className="page-heading">
        <h1>Client Deliverables Portal</h1>
        <p>Monitor tracking health, resource bottlenecks, and upcoming critical project timelines.</p>
      </div>
      <section className="kpi-grid">
        {metrics.map((metric) => <KPIWidget key={metric.title} {...metric} />)}
      </section>
      <div className="dashboard-grid"><BarChart /><DeadlineWidget /></div>
      <RecentActivity />
    </MainLayout>
  );
}
