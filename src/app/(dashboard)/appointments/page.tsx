import { Plus, ChevronLeft, ChevronRight } from "lucide-react";

const timeSlots = [
  "8:00 AM",
  "8:30 AM",
  "9:00 AM",
  "9:30 AM",
  "10:00 AM",
  "10:30 AM",
  "11:00 AM",
  "11:30 AM",
  "12:00 PM",
  "12:30 PM",
  "1:00 PM",
  "1:30 PM",
  "2:00 PM",
  "2:30 PM",
  "3:00 PM",
  "3:30 PM",
  "4:00 PM",
  "4:30 PM",
  "5:00 PM",
];

const appointments = [
  {
    id: "1",
    patient: "Sarah Johnson",
    type: "Cleaning",
    start: "9:00 AM",
    end: "9:30 AM",
    status: "Confirmed",
    dentist: "Dr. Smith",
  },
  {
    id: "2",
    patient: "Mike Peters",
    type: "Root Canal",
    start: "9:30 AM",
    end: "11:00 AM",
    status: "Confirmed",
    dentist: "Dr. Smith",
  },
  {
    id: "3",
    patient: "Emily Davis",
    type: "Checkup",
    start: "10:00 AM",
    end: "10:30 AM",
    status: "Pending",
    dentist: "Dr. Lee",
  },
  {
    id: "4",
    patient: "James Wilson",
    type: "Crown Fitting",
    start: "10:30 AM",
    end: "11:30 AM",
    status: "Confirmed",
    dentist: "Dr. Smith",
  },
  {
    id: "5",
    patient: "Lisa Anderson",
    type: "Extraction",
    start: "11:00 AM",
    end: "12:00 PM",
    status: "Confirmed",
    dentist: "Dr. Lee",
  },
  {
    id: "6",
    patient: "Tom Baker",
    type: "Whitening",
    start: "1:00 PM",
    end: "2:00 PM",
    status: "Confirmed",
    dentist: "Dr. Smith",
  },
  {
    id: "7",
    patient: "Anna Kim",
    type: "Filling",
    start: "2:00 PM",
    end: "2:30 PM",
    status: "Pending",
    dentist: "Dr. Lee",
  },
];

const statusColors: Record<string, string> = {
  Confirmed: "bg-primary/10 text-primary border-primary/20",
  Pending: "bg-yellow-50 text-yellow-700 border-yellow-200",
  Cancelled: "bg-red-50 text-red-700 border-red-200",
};

export default function AppointmentsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Appointments</h1>
          <p className="text-sm text-muted-foreground">Manage your schedule</p>
        </div>
        <button className="inline-flex h-9 items-center gap-2 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary/90">
          <Plus className="h-4 w-4" />
          New Appointment
        </button>
      </div>

      {/* Calendar Navigation */}
      <div className="flex items-center justify-between rounded-lg border bg-card p-4">
        <button className="rounded-md p-1 hover:bg-accent">
          <ChevronLeft className="h-5 w-5" />
        </button>
        <div className="text-center">
          <h2 className="text-lg font-semibold">Wednesday, February 12, 2026</h2>
          <p className="text-sm text-muted-foreground">7 appointments scheduled</p>
        </div>
        <button className="rounded-md p-1 hover:bg-accent">
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      {/* Appointment List View */}
      <div className="rounded-lg border bg-card">
        <div className="divide-y">
          {appointments.map((apt) => (
            <div key={apt.id} className="flex items-center gap-4 p-4 hover:bg-muted/30">
              <div className="w-24 shrink-0 text-center">
                <div className="text-sm font-medium">{apt.start}</div>
                <div className="text-xs text-muted-foreground">{apt.end}</div>
              </div>
              <div
                className={`h-12 w-1 rounded-full ${apt.status === "Confirmed" ? "bg-primary" : "bg-yellow-400"}`}
              />
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-medium">{apt.patient}</span>
                  <span
                    className={`inline-flex items-center rounded-full border px-2 py-0.5 text-xs ${statusColors[apt.status]}`}
                  >
                    {apt.status}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">
                  {apt.type} &middot; {apt.dentist}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
