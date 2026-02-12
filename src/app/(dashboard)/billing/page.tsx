import { Plus, Search, Filter, Download, DollarSign, TrendingUp, AlertCircle, Clock } from "lucide-react";

const billingStats = [
  { name: "Total Revenue", value: "$42,580", change: "+8.2%", icon: DollarSign },
  { name: "Outstanding", value: "$8,320", change: "12 invoices", icon: AlertCircle },
  { name: "Collected MTD", value: "$34,260", change: "+15%", icon: TrendingUp },
  { name: "Avg. Days to Pay", value: "14 days", change: "-3 days", icon: Clock },
];

const invoices = [
  {
    id: "INV-2847",
    patient: "Sarah Johnson",
    date: "Feb 10, 2026",
    amount: "$450.00",
    status: "Paid",
    type: "Cleaning + X-rays",
  },
  {
    id: "INV-2846",
    patient: "Mike Peters",
    date: "Feb 8, 2026",
    amount: "$1,200.00",
    status: "Pending",
    type: "Root Canal",
  },
  {
    id: "INV-2845",
    patient: "Emily Davis",
    date: "Feb 5, 2026",
    amount: "$250.00",
    status: "Paid",
    type: "Checkup",
  },
  {
    id: "INV-2844",
    patient: "James Wilson",
    date: "Feb 3, 2026",
    amount: "$800.00",
    status: "Overdue",
    type: "Crown",
  },
  {
    id: "INV-2843",
    patient: "Lisa Anderson",
    date: "Feb 1, 2026",
    amount: "$350.00",
    status: "Paid",
    type: "Extraction",
  },
  {
    id: "INV-2842",
    patient: "Tom Baker",
    date: "Jan 29, 2026",
    amount: "$600.00",
    status: "Pending",
    type: "Whitening",
  },
];

const statusColors: Record<string, string> = {
  Paid: "bg-green-50 text-green-700",
  Pending: "bg-yellow-50 text-yellow-700",
  Overdue: "bg-red-50 text-red-700",
  Draft: "bg-gray-50 text-gray-700",
};

export default function BillingPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Billing</h1>
          <p className="text-sm text-muted-foreground">Manage invoices and payments</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="inline-flex h-9 items-center gap-2 rounded-md border border-input bg-background px-3 text-sm font-medium hover:bg-accent hover:text-accent-foreground">
            <Download className="h-4 w-4" />
            Export
          </button>
          <button className="inline-flex h-9 items-center gap-2 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary/90">
            <Plus className="h-4 w-4" />
            New Invoice
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {billingStats.map((stat) => (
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

      {/* Search */}
      <div className="flex items-center gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search invoices..."
            className="h-9 w-full rounded-md border border-input bg-background pl-9 pr-3 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
        </div>
        <button className="inline-flex h-9 items-center gap-2 rounded-md border border-input bg-background px-3 text-sm font-medium hover:bg-accent hover:text-accent-foreground">
          <Filter className="h-4 w-4" />
          Filter
        </button>
      </div>

      {/* Invoices Table */}
      <div className="rounded-lg border bg-card">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-muted/50">
                <th className="px-4 py-3 text-left font-medium text-muted-foreground">Invoice</th>
                <th className="px-4 py-3 text-left font-medium text-muted-foreground">Patient</th>
                <th className="px-4 py-3 text-left font-medium text-muted-foreground">Type</th>
                <th className="px-4 py-3 text-left font-medium text-muted-foreground">Date</th>
                <th className="px-4 py-3 text-left font-medium text-muted-foreground">Amount</th>
                <th className="px-4 py-3 text-left font-medium text-muted-foreground">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {invoices.map((invoice) => (
                <tr key={invoice.id} className="hover:bg-muted/30">
                  <td className="px-4 py-3 font-medium">{invoice.id}</td>
                  <td className="px-4 py-3">{invoice.patient}</td>
                  <td className="px-4 py-3 text-muted-foreground">{invoice.type}</td>
                  <td className="px-4 py-3 text-muted-foreground">{invoice.date}</td>
                  <td className="px-4 py-3 font-medium">{invoice.amount}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${statusColors[invoice.status]}`}
                    >
                      {invoice.status}
                    </span>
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
