import { useState } from "react";
import {
  Plus,
  Search,
  Filter,
  MoreHorizontal,
  Mail,
} from "lucide-react";

import PageHeader from "../../components/common/PageHeader";
import EmployeeFormModal from "../../components/forms/EmployeeFormModal";

interface Employee {
  id: number;
  name: string;
  email: string;
  department: string;
  role: string;
  status: "Active" | "Inactive";
  joinDate: string;
}

const employees: Employee[] = [
  {
    id: 1,
    name: "Aarav Sharma",
    email: "aarav@cloudhr.com",
    department: "Engineering",
    role: "Frontend Developer",
    status: "Active",
    joinDate: "12 Jan 2026",
  },
  {
    id: 2,
    name: "Priya Singh",
    email: "priya@cloudhr.com",
    department: "Human Resources",
    role: "HR Manager",
    status: "Active",
    joinDate: "04 Feb 2026",
  },
  {
    id: 3,
    name: "Rahul Verma",
    email: "rahul@cloudhr.com",
    department: "Finance",
    role: "Accountant",
    status: "Active",
    joinDate: "18 Feb 2026",
  },
  {
    id: 4,
    name: "Ananya Gupta",
    email: "ananya@cloudhr.com",
    department: "Marketing",
    role: "Marketing Executive",
    status: "Active",
    joinDate: "01 Mar 2026",
  },
  {
    id: 5,
    name: "Vikram Mehta",
    email: "vikram@cloudhr.com",
    department: "Engineering",
    role: "Backend Developer",
    status: "Inactive",
    joinDate: "21 Mar 2026",
  },
];

export default function Employees() {
  const [isModalOpen, setIsModalOpen] =
    useState(false);

  return (
    <div className="min-w-0 space-y-6">

      {/* PAGE HEADER */}
      <PageHeader
        title="Employees"
        description="Manage your organization's employees."
        action={
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            <Plus size={18} />
            Add Employee
          </button>
        }
      />

      {/* STATISTICS */}
      <div className="grid gap-4 sm:grid-cols-3">

        <StatCard
          title="Total Employees"
          value="124"
        />

        <StatCard
          title="Active Employees"
          value="118"
        />

        <StatCard
          title="Inactive Employees"
          value="6"
        />

      </div>

      {/* EMPLOYEE TABLE */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

        {/* TOOLBAR */}
        <div className="flex flex-col gap-4 border-b border-slate-200 p-5 lg:flex-row lg:items-center lg:justify-between">

          {/* SEARCH */}
          <div className="relative w-full lg:max-w-sm">
            <Search
              size={19}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="text"
              placeholder="Search employees..."
              className="w-full rounded-xl border border-slate-200 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-50"
            />
          </div>

          {/* ACTIONS */}
          <div className="flex gap-3">

            <button
              type="button"
              className="flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
            >
              <Filter size={17} />
              Filter
            </button>

            <button
              type="button"
              className="rounded-xl border border-slate-200 px-4 py-3 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
            >
              Export
            </button>

          </div>
        </div>

        {/* TABLE */}
        <div className="overflow-x-auto">

          <table className="w-full min-w-[900px]">

            {/* TABLE HEADER */}
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50 text-left text-xs uppercase tracking-wider text-slate-400">

                <th className="px-6 py-4">
                  Employee
                </th>

                <th className="px-6 py-4">
                  Department
                </th>

                <th className="px-6 py-4">
                  Role
                </th>

                <th className="px-6 py-4">
                  Join Date
                </th>

                <th className="px-6 py-4">
                  Status
                </th>

                <th className="px-6 py-4">
                  Action
                </th>

              </tr>
            </thead>

            {/* TABLE BODY */}
            <tbody>

              {employees.map((employee) => (
                <tr
                  key={employee.id}
                  className="border-b border-slate-100 last:border-0 hover:bg-slate-50"
                >

                  {/* EMPLOYEE */}
                  <td className="px-6 py-4">

                    <div className="flex items-center gap-3">

                      {/* Avatar */}
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100 font-semibold text-blue-600">
                        {employee.name.charAt(0)}
                      </div>

                      {/* Name + Email */}
                      <div>

                        <p className="text-sm font-semibold text-slate-900">
                          {employee.name}
                        </p>

                        <div className="mt-1 flex items-center gap-1 text-xs text-slate-400">
                          <Mail size={12} />

                          {employee.email}
                        </div>

                      </div>

                    </div>

                  </td>

                  {/* DEPARTMENT */}
                  <td className="px-6 py-4 text-sm text-slate-600">
                    {employee.department}
                  </td>

                  {/* ROLE */}
                  <td className="px-6 py-4 text-sm text-slate-600">
                    {employee.role}
                  </td>

                  {/* JOIN DATE */}
                  <td className="px-6 py-4 text-sm text-slate-500">
                    {employee.joinDate}
                  </td>

                  {/* STATUS */}
                  <td className="px-6 py-4">

                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        employee.status === "Active"
                          ? "bg-emerald-50 text-emerald-600"
                          : "bg-slate-100 text-slate-500"
                      }`}
                    >
                      {employee.status}
                    </span>

                  </td>

                  {/* ACTION */}
                  <td className="px-6 py-4">

                    <button
                      type="button"
                      className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                    >
                      <MoreHorizontal size={19} />
                    </button>

                  </td>

                </tr>
              ))}

            </tbody>

          </table>

        </div>

        {/* PAGINATION */}
        <div className="flex flex-col gap-3 border-t border-slate-200 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">

          <p className="text-sm text-slate-500">
            Showing{" "}
            <strong className="text-slate-700">
              1–5
            </strong>{" "}
            of{" "}
            <strong className="text-slate-700">
              124
            </strong>{" "}
            employees
          </p>

          <div className="flex gap-2">

            <button
              type="button"
              className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-500 transition hover:bg-slate-50"
            >
              Previous
            </button>

            <button
              type="button"
              className="rounded-lg bg-blue-600 px-3 py-2 text-sm font-medium text-white"
            >
              1
            </button>

            <button
              type="button"
              className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-600 transition hover:bg-slate-50"
            >
              2
            </button>

            <button
              type="button"
              className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-500 transition hover:bg-slate-50"
            >
              Next
            </button>

          </div>

        </div>

      </div>

      {/* ADD EMPLOYEE MODAL */}
      <EmployeeFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />

    </div>
  );
}

/* STAT CARD */

function StatCard({
  title,
  value,
}: {
  title: string;
  value: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md">

      <p className="text-sm text-slate-500">
        {title}
      </p>

      <p className="mt-2 text-2xl font-bold text-slate-900">
        {value}
      </p>

    </div>
  );
}