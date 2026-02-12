export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Settings</h1>
        <p className="text-sm text-muted-foreground">Manage your practice settings</p>
      </div>

      {/* Practice Info */}
      <div className="rounded-lg border bg-card">
        <div className="border-b p-4">
          <h2 className="font-semibold">Practice Information</h2>
          <p className="text-sm text-muted-foreground">
            Update your practice details and contact information
          </p>
        </div>
        <div className="grid gap-4 p-6 sm:grid-cols-2">
          <div>
            <label className="block text-sm font-medium">Practice Name</label>
            <input
              type="text"
              defaultValue="Elite Dental Care"
              className="mt-1 flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
          </div>
          <div>
            <label className="block text-sm font-medium">Phone</label>
            <input
              type="text"
              defaultValue="(555) 123-4567"
              className="mt-1 flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
          </div>
          <div>
            <label className="block text-sm font-medium">Email</label>
            <input
              type="email"
              defaultValue="office@elitedental.com"
              className="mt-1 flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
          </div>
          <div>
            <label className="block text-sm font-medium">Website</label>
            <input
              type="text"
              defaultValue="www.elitedental.com"
              className="mt-1 flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-sm font-medium">Address</label>
            <input
              type="text"
              defaultValue="123 Main St, Suite 100, Los Angeles, CA 90001"
              className="mt-1 flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
          </div>
        </div>
        <div className="flex justify-end border-t p-4">
          <button className="inline-flex h-9 items-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary/90">
            Save Changes
          </button>
        </div>
      </div>

      {/* Office Hours */}
      <div className="rounded-lg border bg-card">
        <div className="border-b p-4">
          <h2 className="font-semibold">Office Hours</h2>
          <p className="text-sm text-muted-foreground">Set your regular office hours</p>
        </div>
        <div className="divide-y">
          {[
            { day: "Monday", hours: "8:00 AM - 5:00 PM", open: true },
            { day: "Tuesday", hours: "8:00 AM - 5:00 PM", open: true },
            { day: "Wednesday", hours: "8:00 AM - 5:00 PM", open: true },
            { day: "Thursday", hours: "8:00 AM - 5:00 PM", open: true },
            { day: "Friday", hours: "8:00 AM - 3:00 PM", open: true },
            { day: "Saturday", hours: "9:00 AM - 1:00 PM", open: true },
            { day: "Sunday", hours: "Closed", open: false },
          ].map((schedule) => (
            <div key={schedule.day} className="flex items-center justify-between px-6 py-3">
              <span className="text-sm font-medium">{schedule.day}</span>
              <span className={`text-sm ${schedule.open ? "" : "text-muted-foreground"}`}>
                {schedule.hours}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Team Members */}
      <div className="rounded-lg border bg-card">
        <div className="flex items-center justify-between border-b p-4">
          <div>
            <h2 className="font-semibold">Team Members</h2>
            <p className="text-sm text-muted-foreground">Manage staff and their roles</p>
          </div>
          <button className="inline-flex h-8 items-center rounded-md bg-primary px-3 text-xs font-medium text-primary-foreground hover:bg-primary/90">
            Invite Member
          </button>
        </div>
        <div className="divide-y">
          {[
            { name: "Dr. John Smith", email: "john@elitedental.com", role: "Owner" },
            { name: "Dr. Amy Lee", email: "amy@elitedental.com", role: "Dentist" },
            { name: "Sarah Chen", email: "sarah@elitedental.com", role: "Hygienist" },
            { name: "Maria Garcia", email: "maria@elitedental.com", role: "Front Desk" },
          ].map((member) => (
            <div key={member.email} className="flex items-center justify-between px-6 py-3">
              <div>
                <p className="text-sm font-medium">{member.name}</p>
                <p className="text-xs text-muted-foreground">{member.email}</p>
              </div>
              <span className="inline-flex items-center rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium text-secondary-foreground">
                {member.role}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Subscription */}
      <div className="rounded-lg border bg-card">
        <div className="border-b p-4">
          <h2 className="font-semibold">Subscription</h2>
          <p className="text-sm text-muted-foreground">Manage your plan and billing</p>
        </div>
        <div className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-lg font-semibold">Professional Plan</span>
                <span className="inline-flex items-center rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">
                  Active
                </span>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">
                $149/month &middot; Next billing date: March 1, 2026
              </p>
            </div>
            <button className="inline-flex h-9 items-center rounded-md border border-input bg-background px-4 text-sm font-medium hover:bg-accent hover:text-accent-foreground">
              Change Plan
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
