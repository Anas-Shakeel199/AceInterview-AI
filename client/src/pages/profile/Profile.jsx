import React from "react";
import { CalendarDays, Mail, ShieldCheck, UserRound } from "lucide-react";
import useAuth from "../../hooks/useAuth";

function Profile() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <div className="text-sm text-gray-500">Loading profile...</div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <p className="text-sm text-gray-500">
          Unable to load profile information.
        </p>
      </div>
    );
  }

  const initials = user.name
    ?.split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const formatDate = (date) => {
    if (!date) return "N/A";

    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Profile
        </h1>

        <p className="mt-1 text-sm text-gray-500">
          Manage and view your account information.
        </p>
      </div>

      {/* Profile Header Card */}
      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
        <div className="h-32 bg-gradient-to-r from-indigo-600 to-violet-600" />

        <div className="px-6 pb-6">
          <div className="-mt-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex items-end gap-4">
              {/* Avatar */}
              <div className="flex h-24 w-24 items-center justify-center rounded-full border-4 border-white bg-indigo-100 text-2xl font-bold text-indigo-700 shadow-md">
                {user.profileImage ? (
                  <img
                    src={user.profileImage}
                    alt={user.name}
                    className="h-full w-full rounded-full object-cover"
                  />
                ) : (
                  initials
                )}
              </div>

              {/* Name */}
              <div className="pb-1">
                <h2 className="text-xl font-semibold text-gray-900">
                  {user.name}
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  {user.email}
                </p>
              </div>
            </div>

            {/* Edit Button */}
            <button
              type="button"
              className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
            >
              Edit Profile
            </button>
          </div>
        </div>
      </div>

      {/* Account Information */}
      <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-gray-900">
            Account Information
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Your basic account details and account status.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {/* Full Name */}
          <div className="rounded-xl border border-gray-100 bg-gray-50 p-4">
            <div className="mb-2 flex items-center gap-2 text-gray-500">
              <UserRound size={18} />
              <span className="text-sm">Full Name</span>
            </div>

            <p className="font-medium text-gray-900">
              {user.name}
            </p>
          </div>

          {/* Email */}
          <div className="rounded-xl border border-gray-100 bg-gray-50 p-4">
            <div className="mb-2 flex items-center gap-2 text-gray-500">
              <Mail size={18} />
              <span className="text-sm">Email Address</span>
            </div>

            <p className="font-medium text-gray-900 break-all">
              {user.email}
            </p>
          </div>

          {/* Role */}
          <div className="rounded-xl border border-gray-100 bg-gray-50 p-4">
            <div className="mb-2 flex items-center gap-2 text-gray-500">
              <ShieldCheck size={18} />
              <span className="text-sm">Account Role</span>
            </div>

            <p className="font-medium capitalize text-gray-900">
              {user.role}
            </p>
          </div>

          {/* Verification */}
          <div className="rounded-xl border border-gray-100 bg-gray-50 p-4">
            <div className="mb-2 flex items-center gap-2 text-gray-500">
              <ShieldCheck size={18} />
              <span className="text-sm">Email Verification</span>
            </div>

            <span
              className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${
                user.isEmailVerified
                  ? "bg-green-100 text-green-700"
                  : "bg-yellow-100 text-yellow-700"
              }`}
            >
              {user.isEmailVerified ? "Verified" : "Not Verified"}
            </span>
          </div>
        </div>
      </div>

      {/* Account Dates */}
      <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-gray-900">
            Account Activity
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Important dates related to your account.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {/* Created */}
          <div className="flex items-center gap-4 rounded-xl border border-gray-100 p-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
              <CalendarDays size={20} />
            </div>

            <div>
              <p className="text-sm text-gray-500">
                Account Created
              </p>

              <p className="mt-1 font-medium text-gray-900">
                {formatDate(user.createdAt)}
              </p>
            </div>
          </div>

          {/* Updated */}
          <div className="flex items-center gap-4 rounded-xl border border-gray-100 p-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
              <CalendarDays size={20} />
            </div>

            <div>
              <p className="text-sm text-gray-500">
                Last Updated
              </p>

              <p className="mt-1 font-medium text-gray-900">
                {formatDate(user.updatedAt)}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;