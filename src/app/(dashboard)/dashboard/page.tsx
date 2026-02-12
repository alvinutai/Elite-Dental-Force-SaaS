import { Users, Calendar, CreditCard, TrendingUp, Clock, AlertCircle } from "lucide-react";

const stats = [
  { name: "Total Patients", value: "1,284", change: "+12%", icon: Users },
  { name: "Appointments Today", value: "18", change: "+3", icon: Calendar },
  { name: "Revenue (MTD)", value: "$42,580", change: "+8.2%", icon: CreditCard },
  { name: "Avg. Wait Time", value: "12 min", change: "-2 min", icon: Clock },
];

const upcomingAppointments = [
  { patient: "Sarah Johnson", time: "9:00 AM", type: "Cleaning", status: "Confirmed" },
  { patient: "Mike Peters", time: "9:30 AM", type: "Root Canal", status: "Confirmed" },
  { patient: "Emily Davis", time: "10:00 AM", type: "Checkup", status: "Pending" },
  { patient: "James Wilson", time: "10:30 AM", type: "Crown Fitting", status: "Confirmed" },
  { patient: "Lisa Anderson", time: "11:00 AM", type: "Extraction", status: "Confirmed" },
];

const recentActivity = [
  { action: "New patient registered", detail: "Robert Chen", time: "5 min ago" },
  { action: "Invoice paid", detail: "#INV-2847 - $450.00", time: "15 min ago" },
  { action: "Appointment rescheduled", detail: "Maria Garcia → Tomorrow 2PM", time: "1 hr ago" },
  { action: "Treatment completed", detail: "Crown Fitting - Tom Baker", time: "2 hrs ago" },
];

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="text-sm text-muted-foreground">Welcome back. Here&apos;s your practice overview.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.name} className="rounded-lg border bg-card p-6">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">{stat.name}</span>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </div>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-2xl font-bold">{stat.value}</span>
              <span className="text-xs font-medium text-primary">{stat.change}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Upcoming Appointments */}
        <div className="rounded-lg border bg-card">
          <div className="flex items-center justify-between border-b p-4">
            <h2 className="font-semibold">Upcoming Appointments</h2>
            <a href="/appointments" className="text-sm text-primary hover:underline">
              View all
            </a>
          </div>
          <div className="divide-y">
            {upcomingAppointments.map((apt) => (
              <div key={apt.patient + apt.time} className="flex items-center justify-between p-4">
                <div>
                  <p className="text-sm font-medium">{apt.patient}</p>
                  <p className="text-xs text-muted-foreground">
                    {apt.time} &middot; {apt.type}
                  </p>
                </div>
                <span
                  className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${
                    apt.status === "Confirmed"
                      ? "bg-primary/10 text-primary"
                      : "bg-yellow-100 text-yellow-800"
                  }`}
                >
                  {apt.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="rounded-lg border bg-card">
          <div className="border-b p-4">
            <h2 className="font-semibold">Recent Activity</h2>
          </div>
          <div className="divide-y">
            {recentActivity.map((activity) => (
              <div key={activity.detail} className="flex items-start gap-3 p-4">
                <div className="mt-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-primary/10">
                  <TrendingUp className="h-3 w-3 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium">{activity.action}</p>
                  <p className="text-xs text-muted-foreground">{activity.detail}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
