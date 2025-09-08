"use client";

import { useEffect, useMemo, useState } from "react";
import { getCurrentUser, updateUser, type UserRecord } from "@/lib/auth";
import { User as UserIcon, Mail, Shield } from "lucide-react";

export default function ProfilePage() {
  const [user, setUser] = useState<UserRecord | null>(null);
  const [name, setName] = useState("");
  const [role, setRole] = useState<UserRecord["role"]>("Staff");
  const [isSaving, setIsSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const u = getCurrentUser();
    setUser(u);
    if (u) {
      setName(u.name);
      setRole(u.role);
    }
  }, []);

  const initials = useMemo(() => {
    const source = name || user?.name || "";
    const parts = source.trim().split(/\s+/);
    return parts
      .slice(0, 2)
      .map((p) => p[0]?.toUpperCase() || "")
      .join("");
  }, [name, user]);

  const handleSave = async () => {
    if (!user) return;
    setIsSaving(true);
    await new Promise((r) => setTimeout(r, 300));
    const updated = updateUser(user.id, { name, role });
    setUser(updated);
    setIsSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 1800);
  };

  if (!user) {
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-gray-900">Profile</h1>
        <div className="bg-white p-6 rounded-lg border border-gray-200">
          <p className="text-gray-600">You are not logged in.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="relative overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-shadow duration-300 hover:shadow-md">
        <div className="h-28 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600" />
        <div className="p-6 -mt-12">
          <div className="flex items-end md:items-center md:justify-between flex-col md:flex-row gap-4">
            <div className="flex items-center gap-4">
              <div className="h-20 w-20 rounded-full bg-white shadow ring-4 ring-white grid place-items-center">
                <div className="h-16 w-16 rounded-full bg-blue-600 text-white grid place-items-center text-xl font-semibold">
                  {initials || "U"}
                </div>
              </div>
              <div>
                <h1 className="text-xl md:text-2xl font-semibold text-gray-900 tracking-tight">
                  {name}
                </h1>
                <div className="mt-1 flex items-center gap-2">
                  <span className="inline-flex items-center rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-200">
                    {role}
                  </span>
                  <span className="text-gray-400">•</span>
                  <span className="text-sm text-gray-600">{user.email}</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={handleSave}
                disabled={isSaving}
                className="inline-flex items-center rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 transition-colors"
              >
                {isSaving ? "Saving..." : "Save Changes"}
              </button>
            </div>
          </div>
          {saved && (
            <div className="mt-4">
              <div className="inline-flex items-center rounded-md bg-emerald-50 px-3 py-2 text-sm font-medium text-emerald-700 ring-1 ring-inset ring-emerald-200 transition-opacity">
                Changes saved
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 space-y-4 transition-shadow duration-300 hover:shadow-md">
            <h2 className="text-sm font-semibold text-gray-900">
              Account Summary
            </h2>
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-md bg-blue-50 text-blue-600 grid place-items-center">
                  <UserIcon className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-gray-500">Name</p>
                  <p className="font-medium text-gray-900">{name}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-md bg-violet-50 text-violet-600 grid place-items-center">
                  <Shield className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-gray-500">Role</p>
                  <p className="font-medium text-gray-900">{role}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-md bg-emerald-50 text-emerald-600 grid place-items-center">
                  <Mail className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-gray-500">Email</p>
                  <p className="font-medium text-gray-900">{user.email}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm transition-shadow duration-300 hover:shadow-md">
            <div className="px-6 py-4 border-b border-gray-100">
              <h2 className="text-sm font-semibold text-gray-900">
                Profile Details
              </h2>
              <p className="text-xs text-gray-500 mt-1">
                Update your basic information
              </p>
            </div>
            <div className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Full Name
                  </label>
                  <div className="mt-1 relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <UserIcon className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      type="text"
                      className="appearance-none block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500 sm:text-sm transition"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Role
                  </label>
                  <div className="mt-1 relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Shield className="h-5 w-5 text-gray-400" />
                    </div>
                    <select
                      value={role}
                      onChange={(e) => setRole(e.target.value as any)}
                      className="appearance-none block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500 sm:text-sm transition"
                    >
                      <option value="Admin">Admin</option>
                      <option value="HR">HR</option>
                      <option value="Staff">Staff</option>
                    </select>
                  </div>
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700">
                    Email
                  </label>
                  <div className="mt-1 relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Mail className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      value={user.email}
                      disabled
                      type="email"
                      className="appearance-none block w-full pl-10 pr-3 py-2 border border-gray-200 rounded-md bg-gray-50 text-gray-600 sm:text-sm"
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-end">
              <button
                onClick={handleSave}
                disabled={isSaving}
                className="inline-flex items-center rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 transition-colors"
              >
                {isSaving ? "Saving..." : "Save Changes"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
