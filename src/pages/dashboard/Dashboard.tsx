import {
  Users,
  UserCheck,
  CalendarDays,
  Wallet,
  ArrowUpRight,
  MoreHorizontal,
} from "lucide-react";

const stats = [
  {
    title: "Total Employees",
    value: "124",
    change: "+12.5%",
    icon: Users,
  },
  {
    title: "Present Today",
    value: "112",
    change: "+8.2%",
    icon: UserCheck,
  },
  {
    title: "On Leave",
    value: "8",
    change: "-2.4%",
    icon: CalendarDays,
  },
  {
    title: "Payroll",
    value: "₹18.4L",
    change: "+5.6%",
    icon: Wallet,
  },
];

export default function Dashboard() {
  return (
    <div className="space-y-8">

      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            Good morning, Yuvraj 👋
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Here's what's happening with your organization today.
          </p>
        </div>

        <button className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700">
          + Add Employee
        </button>
      </div>

      {/* Statistics */}
<div className="grid min-w-0 gap-4 sm:grid-cols-2 xl:grid-cols-4">        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-start justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <Icon size={22} />
                </div>

                <button className="text-slate-400 hover:text-slate-600">
                  <MoreHorizontal size={20} />
                </button>
              </div>

              <p className="mt-5 text-sm text-slate-500">
                {stat.title}
              </p>

              <div className="mt-1 flex items-end justify-between">
                <h3 className="text-2xl font-bold text-slate-900">
                  {stat.value}
                </h3>

                <span className="flex items-center gap-1 text-xs font-semibold text-emerald-600">
                  <ArrowUpRight size={14} />
                  {stat.change}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Main Grid */}
<div className="grid min-w-0 gap-6 xl:grid-cols-3">
        {/* Attendance */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm xl:col-span-2">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-slate-900">
                Attendance Overview
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                Employee attendance for this week
              </p>
            </div>

            <button className="text-sm font-medium text-blue-600 hover:text-blue-700">
              View details
            </button>
          </div>

          <div className="mt-8 flex h-64 items-end justify-around gap-3 border-b border-slate-100">
            {[72, 85, 68, 92, 78, 88, 64].map(
              (height, index) => (
                <div
                  key={index}
                  className="flex h-full flex-1 flex-col items-center justify-end gap-2"
                >
                  <div
                    className="w-full max-w-10 rounded-t-lg bg-blue-500 transition hover:bg-blue-600"
                    style={{ height: `${height}%` }}
                  />

                  <span className="text-xs text-slate-400">
                    {
                      ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][
                        index
                      ]
                    }
                  </span>
                </div>
              )
            )}
          </div>
        </div>

        {/* Leave Summary */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="font-semibold text-slate-900">
            Leave Summary
          </h3>

          <p className="mt-1 text-sm text-slate-500">
            Current leave requests
          </p>

          <div className="mt-8 space-y-5">
            <LeaveItem
              label="Approved"
              value="18"
              width="78%"
            />

            <LeaveItem
              label="Pending"
              value="6"
              width="35%"
            />

            <LeaveItem
              label="Rejected"
              value="3"
              width="18%"
            />
          </div>

          <button className="mt-8 w-full rounded-xl border border-slate-200 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50">
            View all requests
          </button>
        </div>
      </div>

      {/* Recent Employees */}
      <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-200 p-6">
          <div>
            <h3 className="font-semibold text-slate-900">
              Recent Employees
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              Recently added employees
            </p>
          </div>

          <button className="text-sm font-semibold text-blue-600">
            View all
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px]">
            <thead>
              <tr className="border-b border-slate-100 text-left text-xs uppercase tracking-wider text-slate-400">
                <th className="px-6 py-4">Employee</th>
                <th className="px-6 py-4">Department</th>
                <th className="px-6 py-4">Role</th>
                <th className="px-6 py-4">Status</th>
              </tr>
            </thead>

            <tbody>
              {[
                ["Aarav Sharma", "Engineering", "Frontend Developer"],
                ["Priya Singh", "Human Resources", "HR Manager"],
                ["Rahul Verma", "Finance", "Accountant"],
              ].map((employee) => (
                <tr
                  key={employee[0]}
                  className="border-b border-slate-100 last:border-0"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-sm font-semibold text-slate-600">
                        {employee[0][0]}
                      </div>

                      <span className="text-sm font-medium text-slate-900">
                        {employee[0]}
                      </span>
                    </div>
                  </td>

                  <td className="px-6 py-4 text-sm text-slate-500">
                    {employee[1]}
                  </td>

                  <td className="px-6 py-4 text-sm text-slate-500">
                    {employee[2]}
                  </td>

                  <td className="px-6 py-4">
                    <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-600">
                      Active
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

function LeaveItem({
  label,
  value,
  width,
}: {
  label: string;
  value: string;
  width: string;
}) {
  return (
    <div>
      <div className="mb-2 flex justify-between text-sm">
        <span className="text-slate-600">{label}</span>
        <span className="font-semibold text-slate-900">
          {value}
        </span>
      </div>

      <div className="h-2 overflow-hidden rounded-full bg-slate-100">
        <div
          className="h-full rounded-full bg-blue-500"
          style={{ width }}
        />
      </div>
    </div>
  );
}