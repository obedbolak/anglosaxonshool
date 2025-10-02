// components/auth/LoginForm.tsx
"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useThemeColors } from "../../hooks/useThemeColors";
import {
  User,
  Lock,
  Eye,
  EyeOff,
  LogIn,
  UserCheck,
  Users,
  GraduationCap,
  AlertCircle,
} from "lucide-react";

const userTypes = [
  {
    value: "student",
    label: "Student",
    icon: GraduationCap,
    description: "Access your academic records and assignments",
  },
  {
    value: "parent",
    label: "Parent/Guardian",
    icon: Users,
    description: "Monitor your child's progress and school activities",
  },
  {
    value: "staff",
    label: "Staff/Teacher",
    icon: UserCheck,
    description: "Access teaching resources and administrative tools",
  },
];

export function LoginForm() {
  const colors = useThemeColors();
  const router = useRouter();
  const [formData, setFormData] = useState({
    userType: "student",
    identifier: "",
    password: "",
    rememberMe: false,
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]:
        type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    }));
    setError(""); // Clear error when user types
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // Mock authentication logic
      if (formData.identifier === "demo" && formData.password === "password") {
        // Redirect based on user type
        switch (formData.userType) {
          case "student":
            router.push("/student-portal");
            break;
          case "parent":
            router.push("/parent-portal");
            break;
          case "staff":
            router.push("/staff-portal");
            break;
          default:
            router.push("/portal");
        }
      } else {
        setError(
          "Invalid credentials. Please check your ID/email and password."
        );
      }
    } catch (err) {
      setError("Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const getPlaceholderText = () => {
    switch (formData.userType) {
      case "student":
        return "Student ID (e.g., STU2024001)";
      case "parent":
        return "Email or Parent ID";
      case "staff":
        return "Staff ID or Email";
      default:
        return "ID or Email";
    }
  };

  return (
    <section
      className="min-h-screen flex items-center justify-center py-12 px-4"
      style={{ backgroundColor: colors.background.secondary }}
    >
      <div className="max-w-md w-full">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="relative w-20 h-20 mx-auto mb-4">
            <Image
              src="https://images.unsplash.com/photo-1562774053-701939374585?w=400&h=400&fit=crop&crop=center"
              alt="CTK Anglo-Saxon Logo"
              fill
              className="object-contain rounded-full"
            />
          </div>
          <h1
            className="text-2xl font-bold mb-2"
            style={{ color: colors.text.primary }}
          >
            Welcome Back
          </h1>
          <p className="text-sm" style={{ color: colors.text.secondary }}>
            Sign in to your CTK Anglo-Saxon portal
          </p>
        </div>

        {/* Login Form */}
        <div
          className="p-8 rounded-2xl border shadow-lg"
          style={{
            backgroundColor: colors.card.background,
            borderColor: colors.card.border,
          }}
        >
          {/* Error Message */}
          {error && (
            <div
              className="mb-6 p-4 rounded-lg border flex items-center space-x-3"
              style={{
                backgroundColor: colors.status.errorBg,
                borderColor: colors.status.errorBorder,
              }}
            >
              <AlertCircle size={20} style={{ color: colors.status.error }} />
              <span
                className="text-sm"
                style={{ color: colors.status.errorText }}
              >
                {error}
              </span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* User Type Selection */}
            <div>
              <label
                className="block text-sm font-medium mb-3"
                style={{ color: colors.text.primary }}
              >
                I am a:
              </label>
              <div className="grid grid-cols-1 gap-3">
                {userTypes.map((type) => (
                  <label
                    key={type.value}
                    className={`flex items-center p-3 rounded-lg border cursor-pointer transition-all duration-200 ${
                      formData.userType === type.value ? "ring-2" : ""
                    }`}
                    style={{
                      backgroundColor:
                        formData.userType === type.value
                          ? colors.interactive.selected
                          : colors.card.backgroundElevated,
                      borderColor:
                        formData.userType === type.value
                          ? colors.border.accent
                          : colors.border.secondary,
                      boxShadow:
                        formData.userType === type.value
                          ? `0 0 0 2px ${colors.border.accent}40` // 40 adds opacity
                          : "none",
                    }}
                  >
                    <input
                      type="radio"
                      name="userType"
                      value={type.value}
                      checked={formData.userType === type.value}
                      onChange={handleInputChange}
                      className="sr-only"
                    />
                    <type.icon
                      size={20}
                      style={{ color: colors.icon.accent }}
                      className="mr-3"
                    />
                    <div>
                      <div
                        className="font-medium"
                        style={{ color: colors.text.primary }}
                      >
                        {type.label}
                      </div>
                      <div
                        className="text-xs"
                        style={{ color: colors.text.secondary }}
                      >
                        {type.description}
                      </div>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* Identifier Input */}
            <div>
              <label
                htmlFor="identifier"
                className="block text-sm font-medium mb-2"
                style={{ color: colors.text.primary }}
              >
                {formData.userType === "student"
                  ? "Student ID"
                  : formData.userType === "parent"
                  ? "Email or Parent ID"
                  : "Staff ID or Email"}
              </label>
              <div className="relative">
                <User
                  size={20}
                  style={{ color: colors.icon.secondary }}
                  className="absolute left-3 top-1/2 transform -translate-y-1/2"
                />
                <input
                  type="text"
                  id="identifier"
                  name="identifier"
                  value={formData.identifier}
                  onChange={handleInputChange}
                  placeholder={getPlaceholderText()}
                  required
                  className="w-full pl-10 pr-4 py-3 rounded-lg border transition-colors duration-200 focus:outline-none focus:ring-2"
                  style={{
                    backgroundColor: colors.input.background,
                    borderColor: colors.input.border,
                    color: colors.input.text,
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.backgroundColor =
                      colors.input.backgroundFocus;
                    e.currentTarget.style.borderColor =
                      colors.input.borderFocus;
                    e.currentTarget.style.boxShadow = `0 0 0 2px ${colors.input.borderFocus}25`;
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.backgroundColor =
                      colors.input.background;
                    e.currentTarget.style.borderColor = colors.input.border;
                    e.currentTarget.style.boxShadow = "none";
                  }}
                />
              </div>
            </div>

            {/* Password Input */}
            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium mb-2"
                style={{ color: colors.text.primary }}
              >
                Password
              </label>
              <div className="relative">
                <Lock
                  size={20}
                  style={{ color: colors.icon.secondary }}
                  className="absolute left-3 top-1/2 transform -translate-y-1/2"
                />
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  placeholder="Enter your password"
                  required
                  className="w-full pl-10 pr-12 py-3 rounded-lg border transition-colors duration-200 focus:outline-none focus:ring-2"
                  style={{
                    backgroundColor: colors.input.background,
                    borderColor: colors.input.border,
                    color: colors.input.text,
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.backgroundColor =
                      colors.input.backgroundFocus;
                    e.currentTarget.style.borderColor =
                      colors.input.borderFocus;
                    e.currentTarget.style.boxShadow = `0 0 0 2px ${colors.input.borderFocus}25`;
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.backgroundColor =
                      colors.input.background;
                    e.currentTarget.style.borderColor = colors.input.border;
                    e.currentTarget.style.boxShadow = "none";
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 p-1"
                  style={{ color: colors.icon.secondary }}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  name="rememberMe"
                  checked={formData.rememberMe}
                  onChange={handleInputChange}
                  className="w-4 h-4 rounded border"
                  style={{
                    backgroundColor: formData.rememberMe
                      ? colors.button.primary.bg
                      : colors.input.background,
                    borderColor: formData.rememberMe
                      ? colors.button.primary.bg
                      : colors.input.border,
                  }}
                />
                <span
                  className="ml-2 text-sm"
                  style={{ color: colors.text.secondary }}
                >
                  Remember me
                </span>
              </label>
              <Link
                href="/forgot-password"
                className="text-sm transition-colors duration-200"
                style={{ color: colors.text.accent }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = colors.text.primary;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = colors.text.accent;
                }}
              >
                Forgot password?
              </Link>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center py-3 px-4 rounded-lg font-semibold transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              style={{
                backgroundColor: loading
                  ? colors.button.primary.bgDisabled
                  : colors.button.primary.bg,
                color: colors.button.primary.text,
              }}
              onMouseEnter={(e) => {
                if (!loading) {
                  e.currentTarget.style.backgroundColor =
                    colors.button.primary.bgHover;
                }
              }}
              onMouseLeave={(e) => {
                if (!loading) {
                  e.currentTarget.style.backgroundColor =
                    colors.button.primary.bg;
                }
              }}
            >
              {loading ? (
                <div className="flex items-center">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                  Signing in...
                </div>
              ) : (
                <div className="flex items-center">
                  <LogIn size={20} className="mr-2" />
                  Sign In
                </div>
              )}
            </button>
          </form>

          {/* Demo Credentials */}
          <div
            className="mt-6 p-4 rounded-lg border"
            style={{
              backgroundColor: colors.status.infoBg,
              borderColor: colors.status.infoBorder,
            }}
          >
            <p
              className="text-xs font-medium mb-2"
              style={{ color: colors.status.infoText }}
            >
              Demo Credentials:
            </p>
            <p className="text-xs" style={{ color: colors.status.infoText }}>
              ID: demo | Password: password
            </p>
          </div>

          {/* Footer */}
          <div className="mt-6 text-center">
            <p className="text-sm" style={{ color: colors.text.secondary }}>
              Need an account?{" "}
              <Link
                href="/register"
                className="font-medium transition-colors duration-200"
                style={{ color: colors.text.accent }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = colors.text.primary;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = colors.text.accent;
                }}
              >
                Register here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
