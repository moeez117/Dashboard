import React, { useMemo, useState } from "react";
import {
  Users as UsersIcon,
  UserPlus,
  Activity,
  AlertCircle,
  Search,
  ChevronDown,
} from "lucide-react";

/* ---------- Card (blue hover treatment) ---------- */
const Card = ({ children, className = "" }) => (
  <div
    className={[
      "rounded-xl bg-white",
      "border border-blue-400",
      "shadow-sm transition duration-300",
      "hover:border-blue-500 hover:ring-1 hover:ring-blue-300",
      "hover:shadow-lg hover:shadow-blue-200/70 hover:-translate-y-0.5",
      "motion-reduce:transition-none",
      className,
    ].join(" ")}
  >
    {children}
  </div>
);

/* ---------- Demo users ---------- */
const INITIAL_USERS = [
  { id: 1,  name: "Muhammad Shakeel", email: "shakeel7521951@gmail.com", role: "Admin",  status: "active",   verified: true  },
  { id: 2,  name: "Muhammad Shakeel", email: "shakeel752195@gmail.com",  role: "User",   status: "active",   verified: true  },
  { id: 3,  name: "Muhammad Shakeel", email: "shakeel75211@gmail.com",   role: "User",   status: "inactive", verified: false },
  { id: 4,  name: "Muhammad Shakeel", email: "asadsomoro0311@gmail.com", role: "User",   status: "active",   verified: true  },
  { id: 5,  name: "Shakeeel",         email: "Shakeel@123.com",          role: "User",   status: "active",   verified: false },
  { id: 6,  name: "Shakeeel",         email: "Shakeel@123.comm",         role: "User",   status: "inactive", verified: false },
  { id: 7,  name: "shakeel",          email: "Shakeel123@gmail.com",     role: "User",   status: "active",   verified: false },
  { id: 8,  name: "asad",             email: "Asad@123.com",             role: "User",   status: "active",   verified: false },
  { id: 9,  name: "kiran",            email: "zainab03458717@gmail.com", role: "User",   status: "active",   verified: true  },
];

/* ---------- UI helpers ---------- */
const Avatar = ({ name, onClick }) => {
  const letter = (name || "?").charAt(0).toUpperCase();
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-200 text-gray-700 font-semibold border border-gray-300 shrink-0"
      title={name}
      aria-label={`Open ${name}`}
    >
      {letter}
    </button>
  );
};

const Pill = ({ children, color = "indigo" }) => {
  const classes =
    color === "indigo"
      ? "bg-indigo-700 text-white"
      : color === "green"
      ? "bg-green-700 text-white"
      : "bg-rose-700 text-white";
  return (
    <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${classes}`}>
      {children}
    </span>
  );
};

/* ---------- Mobile user card ---------- */
function MobileUserCard({ u, onManage }) {
  return (
    <div className="rounded-lg border border-blue-300/60 p-4 space-y-3 bg-white">
      <div className="flex items-start gap-3">
        <Avatar name={u.name} onClick={() => onManage(u)} />
        <div className="min-w-0">
          <div className="text-blue-700 font-semibold truncate">{u.name}</div>
          <div className="text-xs text-gray-500 truncate">{u.email}</div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
        <div className="text-gray-500">Role</div>
        <div><Pill color="indigo">{u.role}</Pill></div>
        <div className="text-gray-500">Status</div>
        <div>{u.verified ? <Pill color="green">verified</Pill> : <Pill>unverified</Pill>}</div>
      </div>

      <div className="pt-1">
        <button
          type="button"
          onClick={() => onManage(u)}
          className="inline-flex items-center gap-1 rounded-md border border-blue-300/60 px-3 py-1.5 text-blue-700 hover:bg-blue-50 text-sm"
        >
          Manage <ChevronDown size={14} />
        </button>
      </div>
    </div>
  );
}

/* ======================= Users Page ======================= */
export default function Users() {
  const [users, setUsers] = useState(INITIAL_USERS);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(null);
  const [open, setOpen] = useState(false);

  const metrics = useMemo(() => {
    const totalUsers = users.length;
    const activeUsers = users.filter((u) => u.status === "active").length;
    const newUsersToday = 0;
    const churnRate = Math.round(((totalUsers - activeUsers) / Math.max(1, totalUsers)) * 1000) / 10;
    return { totalUsers, activeUsers, newUsersToday, churnRate };
  }, [users]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return users;
    return users.filter(
      (u) =>
        u.name.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        u.role.toLowerCase().includes(q)
    );
  }, [query, users]);

  const openManage = (user) => { setSelected(user); setOpen(true); };
  const closeManage = () => { setOpen(false); setSelected(null); };
  const updateUser = (patch) => {
    if (!selected) return;
    setUsers((prev) => prev.map((u) => (u.id === selected.id ? { ...u, ...patch } : u)));
    setSelected((u) => (u ? { ...u, ...patch } : u));
  };
  const deleteUser = () => {
    if (!selected) return;
    if (window.confirm(`Delete ${selected.name}?`)) {
      setUsers((prev) => prev.filter((u) => u.id !== selected.id));
      closeManage();
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="px-3 sm:px-6 pt-4">
        <h1 className="text-xl sm:text-2xl font-semibold text-gray-800">Users</h1>
        <div className="h-px bg-gradient-to-r from-blue-300/60 to-transparent mt-3" />
      </div>

      <div className="p-3 sm:p-6 space-y-6">
        {/* Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="rounded-md border border-blue-300/60 p-2 text-blue-600"><UsersIcon size={18} /></div>
              <div className="text-sm text-gray-500">Total Users</div>
            </div>
            <div className="mt-2 text-xl sm:text-2xl font-semibold text-blue-700">{metrics.totalUsers}</div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="rounded-md border border-blue-300/60 p-2 text-emerald-600"><UserPlus size={18} /></div>
              <div className="text-sm text-gray-500">New Users Today</div>
            </div>
            <div className="mt-2 text-xl sm:text-2xl font-semibold text-blue-700">{metrics.newUsersToday}</div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="rounded-md border border-blue-300/60 p-2 text-indigo-600"><Activity size={18} /></div>
              <div className="text-sm text-gray-500">Active Users</div>
            </div>
            <div className="mt-2 text-xl sm:text-2xl font-semibold text-blue-700">{metrics.activeUsers}</div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="rounded-md border border-blue-300/60 p-2 text-rose-600"><AlertCircle size={18} /></div>
              <div className="text-sm text-gray-500">Churn Rate</div>
            </div>
            <div className="mt-2 text-xl sm:text-2xl font-semibold text-blue-700">{metrics.churnRate.toFixed(1)}%</div>
          </Card>
        </div>

        {/* Users List */}
        <Card className="p-0">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 p-4">
            <h3 className="text-blue-700 font-semibold">Users</h3>
            <label className="relative w-full md:w-auto md:max-w-xs">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-blue-500" />
              <input
                type="text"
                placeholder="Search users..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full rounded-md border border-blue-300/70 bg-white pl-9 pr-3 py-2 text-sm text-gray-700 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-300/70"
                aria-label="Search users"
              />
            </label>
          </div>

          {/* Mobile cards */}
          <div className="md:hidden px-4 pb-4 space-y-3">
            {filtered.length === 0 && (
              <div className="py-10 text-center text-sm text-gray-500">No users match your search.</div>
            )}
            {filtered.map((u) => (
              <MobileUserCard key={u.id} u={u} onManage={openManage} />
            ))}
          </div>

          {/* Desktop table */}
          <div className="hidden md:block px-5 pb-4">
            <div className="rounded-xl border border-blue-300/60 overflow-x-auto">
              <div className="min-w-[980px]">
                {/* Header */}
                <div className="grid grid-cols-12 px-5 py-3 text-[11px] sm:text-xs font-semibold tracking-wide text-blue-700 uppercase bg-white">
                  <div className="col-span-3">Name</div>
                  <div className="col-span-4">Email</div>
                  <div className="col-span-2">Role</div>
                  <div className="col-span-2">Status</div>
                  <div className="col-span-1 text-right">Actions</div>
                </div>

                {/* Rows */}
                <div className="bg-white">
                  {filtered.map((u, idx) => (
                    <div
                      key={u.id}
                      className={[
                        "grid grid-cols-12 items-center px-5 py-4",
                        "hover:bg-blue-50/50 transition",
                        idx !== filtered.length - 1 ? "border-b border-blue-200/60" : "",
                      ].join(" ")}
                    >
                      {/* Name */}
                      <div className="col-span-3 flex items-center gap-3 min-w-0">
                        <Avatar name={u.name} onClick={() => openManage(u)} />
                        <button
                          type="button"
                          onClick={() => openManage(u)}
                          className="text-[15px] font-semibold text-blue-700 hover:underline text-left truncate"
                          title={u.name}
                        >
                          {u.name}
                        </button>
                      </div>

                      {/* Email */}
                      <div className="col-span-4 text-[15px] text-gray-800 truncate">{u.email}</div>

                      {/* Role pill */}
                      <div className="col-span-2">
                        <Pill color="indigo">{u.role}</Pill>
                      </div>

                      {/* Status */}
                      <div className="col-span-2">
                        {u.verified ? <Pill color="green">verified</Pill> : <Pill>unverified</Pill>}
                      </div>

                      {/* Actions */}
                      <div className="col-span-1 text-right">
                        <button
                          type="button"
                          onClick={() => openManage(u)}
                          className="text-sm text-blue-700 hover:underline inline-flex items-center gap-1"
                          aria-label={`Manage ${u.name}`}
                        >
                          Manage <ChevronDown size={14} />
                        </button>
                      </div>
                    </div>
                  ))}

                  {filtered.length === 0 && (
                    <div className="px-5 py-10 text-center text-sm text-gray-500">
                      No users match your search.
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Manage User Modal */}
      {open && selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4" role="dialog" aria-modal="true">
          <div className="absolute inset-0 bg-black/40" onClick={closeManage} />
          <div className="relative w-full max-w-xl rounded-xl border border-blue-300/70 bg-white p-5 shadow-lg">
            <div className="mb-4">
              <h2 className="text-lg font-semibold text-gray-800">Manage User</h2>
              <p className="text-sm text-gray-500 break-all">{selected.email}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="text-sm">
                <span className="block text-gray-700 mb-1">Name:</span>
                <input
                  className="w-full rounded-md border border-blue-300/70 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300/70"
                  value={selected.name}
                  onChange={(e) => updateUser({ name: e.target.value })}
                />
              </label>

              <label className="text-sm">
                <span className="block text-gray-700 mb-1">Role:</span>
                <select
                  className="w-full rounded-md border border-blue-300/70 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300/70"
                  value={selected.role}
                  onChange={(e) => updateUser({ role: e.target.value })}
                >
                  <option>User</option>
                  <option>Manager</option>
                  <option>Admin</option>
                </select>
              </label>

              <label className="text-sm">
                <span className="block text-gray-700 mb-1">Status:</span>
                <select
                  className="w-full rounded-md border border-blue-300/70 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300/70"
                  value={selected.status}
                  onChange={(e) => updateUser({ status: e.target.value })}
                >
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                  <option value="blocked">Blocked</option>
                </select>
              </label>

              <label className="text-sm flex items-center gap-2 mt-1 sm:mt-6">
                <input
                  type="checkbox"
                  checked={selected.verified}
                  onChange={(e) => updateUser({ verified: e.target.checked })}
                  className="rounded border-blue-300/70 text-blue-600 focus:ring-blue-300/70"
                />
                <span className="text-gray-700">Verified</span>
              </label>
            </div>

            <div className="mt-5 flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-end gap-2">
              <button
                type="button"
                onClick={deleteUser}
                className="rounded-md border border-rose-300 bg-rose-50 px-4 py-2 text-sm text-rose-700 hover:bg-rose-100"
              >
                Delete
              </button>
              <button
                type="button"
                onClick={closeManage}
                className="rounded-md border border-gray-300 bg-gray-100 px-4 py-2 text-sm text-gray-700 hover:bg-gray-200"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
