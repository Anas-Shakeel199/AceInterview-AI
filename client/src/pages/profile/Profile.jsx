
import { useState } from "react";

import {
  CalendarDays,
  Mail,
  ShieldCheck,
  UserRound,
  Pencil,
  X,
} from "lucide-react";

import useAuth from "../../hooks/useAuth";

function Profile() {
  const { user, loading, updateProfile } = useAuth();

  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  if (loading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <p className="text-gray-500">Loading profile...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <p className="text-gray-500">User profile not found.</p>
      </div>
    );
  }

  const handleEdit = () => {
    setName(user.name || "");
    setError("");
    setSuccess("");
    setIsEditing(true);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setName(user.name || "");
    setError("");
  };

  const handleSave = async (e) => {
    e.preventDefault();

    const trimmedName = name.trim();

    if (!trimmedName) {
      setError("Name is required.");
      return;
    }

    if (trimmedName.length < 3) {
      setError("Name must be at least 3 characters.");
      return;
    }

    if (trimmedName.length > 50) {
      setError("Name cannot exceed 50 characters.");
      return;
    }

    if (trimmedName === user.name) {
      setIsEditing(false);
      return;
    }

    try {
      setSaving(true);
      setError("");
      setSuccess("");

      await updateProfile({ name: trimmedName });

      setIsEditing(false);
      setSuccess("Profile updated successfully.");
    } catch (error) {
      setError(
        error?.response?.data?.message ||
          "Failed to update profile. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  const initials = user.name
    ?.split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const formatDate = (date) => {
    if (!date) return "Not available";

    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <div className="mx-auto max-w-5xl space-y-6">

      {/* Profile Header */}
      <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col items-center gap-5 sm:flex-row">

          {/* Profile Image */}
          <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-full bg-indigo-100 text-3xl font-bold text-indigo-600">
            {user.profileImage ? (
              <img
                src={user.profileImage}
                alt="Profile"
                className="h-full w-full object-cover"
              />
            ) : (
              initials
            )}
          </div>

          {/* User Details */}
          <div className="flex-1 text-center sm:text-left">
            <h1 className="text-2xl font-bold text-gray-900">
              {user.name}
            </h1>

            <p className="mt-1 text-gray-500">
              {user.email}
            </p>

            <span className="mt-3 inline-flex rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium capitalize text-indigo-600">
              {user.role}
            </span>
          </div>

          {/* Edit / Cancel Button */}
          {!isEditing ? (
            <button
              type="button"
              onClick={handleEdit}
              className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-700"
            >
              <Pencil size={16} />
              Edit Profile
            </button>
          ) : (
            <button
              type="button"
              onClick={handleCancel}
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <X size={16} />
              Cancel
            </button>
          )}
        </div>
      </div>

      {/* Success Message */}
      {success && (
        <div className="rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-700">
          {success}
        </div>
      )}

      {/* Edit Profile Form */}
      {isEditing && (
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-gray-900">
              Edit Profile
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Update your personal information.
            </p>
          </div>

          <form onSubmit={handleSave} className="space-y-5">

            {/* Name Field */}
            <div>
              <label
                htmlFor="name"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Full Name
              </label>

              <input
                id="name"
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setError("");
                }}
                placeholder="Enter your name"
                disabled={saving}
                maxLength={50}
                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 disabled:bg-gray-100"
              />
            </div>

            {/* Email Field */}
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Email Address
              </label>

              <input
                id="email"
                type="email"
                value={user.email || ""}
                disabled
                className="w-full cursor-not-allowed rounded-lg border border-gray-200 bg-gray-100 px-4 py-3 text-sm text-gray-500"
              />

              <p className="mt-2 text-xs text-gray-500">
                Email address cannot be changed from this form.
              </p>
            </div>

            {/* Error Message */}
            {error && (
              <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-600">
                {error}
              </div>
            )}

            {/* Form Actions */}
            <div className="flex flex-wrap justify-end gap-3">
              <button
                type="button"
                onClick={handleCancel}
                disabled={saving}
                className="rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={saving}
                className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {saving ? "Saving..." : "Save Changes"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Account Information */}
      <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="mb-6 text-lg font-semibold text-gray-900">
          Account Information
        </h2>

        <div className="grid gap-6 sm:grid-cols-2">

          {/* Name */}
          <div className="flex items-start gap-3">
            <div className="rounded-lg bg-indigo-50 p-3 text-indigo-600">
              <UserRound size={20} />
            </div>

            <div>
              <p className="text-sm text-gray-500">Full Name</p>
              <p className="mt-1 font-medium text-gray-900">
                {user.name}
              </p>
            </div>
          </div>

          {/* Email */}
          <div className="flex items-start gap-3">
            <div className="rounded-lg bg-indigo-50 p-3 text-indigo-600">
              <Mail size={20} />
            </div>

            <div>
              <p className="text-sm text-gray-500">Email Address</p>
              <p className="mt-1 break-all font-medium text-gray-900">
                {user.email}
              </p>
            </div>
          </div>

          {/* Role */}
          <div className="flex items-start gap-3">
            <div className="rounded-lg bg-indigo-50 p-3 text-indigo-600">
              <ShieldCheck size={20} />
            </div>

            <div>
              <p className="text-sm text-gray-500">Account Role</p>
              <p className="mt-1 font-medium capitalize text-gray-900">
                {user.role}
              </p>
            </div>
          </div>

          {/* Email Verification */}
          <div className="flex items-start gap-3">
            <div className="rounded-lg bg-indigo-50 p-3 text-indigo-600">
              <ShieldCheck size={20} />
            </div>

            <div>
              <p className="text-sm text-gray-500">Email Verification</p>
              <p className="mt-1 font-medium text-gray-900">
                {user.isEmailVerified ? "Verified" : "Not Verified"}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Account Activity */}
      <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="mb-6 text-lg font-semibold text-gray-900">
          Account Activity
        </h2>

        <div className="grid gap-6 sm:grid-cols-2">

          {/* Created At */}
          <div className="flex items-start gap-3">
            <div className="rounded-lg bg-indigo-50 p-3 text-indigo-600">
              <CalendarDays size={20} />
            </div>

            <div>
              <p className="text-sm text-gray-500">Account Created</p>
              <p className="mt-1 font-medium text-gray-900">
                {formatDate(user.createdAt)}
              </p>
            </div>
          </div>

          {/* Updated At */}
          <div className="flex items-start gap-3">
            <div className="rounded-lg bg-indigo-50 p-3 text-indigo-600">
              <CalendarDays size={20} />
            </div>

            <div>
              <p className="text-sm text-gray-500">Last Updated</p>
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
