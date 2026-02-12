import { Plus, Search, Filter, MoreHorizontal } from "lucide-react";
import Link from "next/link";

const patients = [
  {
    id: "1",
    name: "Sarah Johnson",
    email: "sarah.j@email.com",
    phone: "(555) 123-4567",
    lastVisit: "Jan 15, 2026",
    nextAppointment: "Feb 20, 2026",
    insurance: "Delta Dental",
  },
  {
    id: "2",
    name: "Mike Peters",
    email: "mike.p@email.com",
    phone: "(555) 234-5678",
    lastVisit: "Feb 1, 2026",
    nextAppointment: "Feb 14, 2026",
    insurance: "Cigna",
  },
  {
    id: "3",
    name: "Emily Davis",
    email: "emily.d@email.com",
    phone: "(555) 345-6789",
    lastVisit: "Dec 10, 2025",
    nextAppointment: "Mar 5, 2026",
    insurance: "Aetna",
  },
  {
    id: "4",
    name: "James Wilson",
    email: "james.w@email.com",
    phone: "(555) 456-7890",
    lastVisit: "Jan 28, 2026",
    nextAppointment: "Feb 12, 2026",
    insurance: "MetLife",
  },
  {
    id: "5",
    name: "Lisa Anderson",
    email: "lisa.a@email.com",
    phone: "(555) 567-8901",
    lastVisit: "Feb 5, 2026",
    nextAppointment: "—",
    insurance: "Guardian",
  },
  {
    id: "6",
    name: "Robert Chen",
    email: "robert.c@email.com",
    phone: "(555) 678-9012",
    lastVisit: "New Patient",
    nextAppointment: "Feb 18, 2026",
    insurance: "Delta Dental",
  },
];

export default function PatientsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Patients</h1>
          <p className="text-sm text-muted-foreground">Manage your patient records</p>
        </div>
        <button className="inline-flex h-9 items-center gap-2 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary/90">
          <Plus className="h-4 w-4" />
          Add Patient
        </button>
      </div>

      {/* Search & Filter */}
      <div className="flex items-center gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search patients by name, email, or phone..."
            className="h-9 w-full rounded-md border border-input bg-background pl-9 pr-3 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
        </div>
        <button className="inline-flex h-9 items-center gap-2 rounded-md border border-input bg-background px-3 text-sm font-medium hover:bg-accent hover:text-accent-foreground">
          <Filter className="h-4 w-4" />
          Filter
        </button>
      </div>

      {/* Patient Table */}
      <div className="rounded-lg border bg-card">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-muted/50">
                <th className="px-4 py-3 text-left font-medium text-muted-foreground">Name</th>
                <th className="px-4 py-3 text-left font-medium text-muted-foreground">Contact</th>
                <th className="px-4 py-3 text-left font-medium text-muted-foreground">
                  Last Visit
                </th>
                <th className="px-4 py-3 text-left font-medium text-muted-foreground">
                  Next Appointment
                </th>
                <th className="px-4 py-3 text-left font-medium text-muted-foreground">
                  Insurance
                </th>
                <th className="px-4 py-3 text-right font-medium text-muted-foreground">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {patients.map((patient) => (
                <tr key={patient.id} className="hover:bg-muted/30">
                  <td className="px-4 py-3">
                    <span className="font-medium">{patient.name}</span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="text-sm">{patient.email}</div>
                    <div className="text-xs text-muted-foreground">{patient.phone}</div>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">{patient.lastVisit}</td>
                  <td className="px-4 py-3 text-muted-foreground">{patient.nextAppointment}</td>
                  <td className="px-4 py-3 text-muted-foreground">{patient.insurance}</td>
                  <td className="px-4 py-3 text-right">
                    <button className="rounded-md p-1 text-muted-foreground hover:bg-accent hover:text-accent-foreground">
                      <MoreHorizontal className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
