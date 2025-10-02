// components/portals/StudentDashboard.tsx
"use client";

import { useState } from "react";
import { useThemeColors } from "../../hooks/useThemeColors";
import {
  BookOpen,
  Calendar,
  FileText,
  Award,
  Bell,
  User,
  LogOut,
  Download,
  Clock,
  CheckCircle,
  AlertCircle,
  TrendingUp,
  Users,
  Mail,
} from "lucide-react";

// Mock student data
const studentData = {
  name: "Adaora Okafor",
  studentId: "STU2024001",
  class: "Upper Sixth (Science)",
  house: "David House",
  avatar:
    "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop&crop=face",
  academicYear: "2024/2025",
  term: "1st Term",
};

const quickStats = [
  {
    label: "Current GPA",
    value: "3.85",
    change: "+0.12",
    icon: TrendingUp,
    color: "#10B981",
  },
  {
    label: "Completed Assignments",
    value: "24/28",
    change: "85.7%",
    icon: CheckCircle,
    color: "#3B82F6",
  },
  {
    label: "Attendance Rate",
    value: "96%",
    change: "+2%",
    icon: Users,
    color: "#F59E0B",
  },
  {
    label: "Pending Tasks",
    value: "4",
    change: "-2",
    icon: Clock,
    color: "#EF4444",
  },
];

const recentGrades = [
  { subject: "Mathematics", grade: "A", score: "89%", date: "2024-01-15" },
  { subject: "Physics", grade: "A", score: "92%", date: "2024-01-14" },
  { subject: "Chemistry", grade: "B+", score: "81%", date: "2024-01-12" },
  { subject: "English Language", grade: "A", score: "88%", date: "2024-01-10" },
  { subject: "Biology", grade: "A-", score: "85%", date: "2024-01-08" },
];

const upcomingEvents = [
  {
    title: "Mathematics Mock Exam",
    date: "2024-01-20",
    time: "08:00 AM",
    type: "exam",
  },
  {
    title: "Science Fair Project Due",
    date: "2024-01-22",
    time: "11:59 PM",
    type: "assignment",
  },
  {
    title: "Inter-House Sports Competition",
    date: "2024-01-25",
    time: "02:00 PM",
    type: "event",
  },
  {
    title: "Parent-Teacher Conference",
    date: "2024-01-28",
    time: "09:00 AM",
    type: "meeting",
  },
];

const notifications = [
  {
    message: "New grade posted for Chemistry Lab Report",
    time: "2 hours ago",
    type: "grade",
  },
  {
    message: "Reminder: Physics assignment due tomorrow",
    time: "5 hours ago",
    type: "reminder",
  },
  {
    message: "School library hours extended for exam period",
    time: "1 day ago",
    type: "info",
  },
  {
    message: "Inter-house debate competition registration open",
    time: "2 days ago",
    type: "announcement",
  },
];

const menuItems = [
  { name: "Academic Records", icon: BookOpen, active: true },
  { name: "Assignments", icon: FileText, active: false },
  { name: "Schedule", icon: Calendar, active: false },
  { name: "Grades & Reports", icon: Award, active: false },
  { name: "Messages", icon: Mail, active: false },
  { name: "Profile", icon: User, active: false },
];

export function StudentDashboard() {
  const colors = useThemeColors();
  const [activeMenuItem, setActiveMenuItem] = useState("Academic Records");

  const getEventTypeColor = (type: string) => {
    switch (type) {
      case "exam":
        return colors.status.error;
      case "assignment":
        return colors.status.warning;
      case "event":
        return colors.status.success;
      case "meeting":
        return colors.status.info;
      default:
        return colors.text.secondary;
    }
  };

  const getGradeColor = (grade: string) => {
    if (grade.startsWith("A")) return colors.status.success;
    if (grade.startsWith("B")) return colors.status.warning;
    return colors.status.error;
  };

  return (
    <div
      className="min-h-screen"
      style={{ backgroundColor: colors.background.secondary }}
    >
      {/* Header */}
      <header
        className="border-b"
        style={{
          backgroundColor: colors.nav.background,
          borderColor: colors.nav.border,
        }}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <h1
                className="text-xl font-bold"
                style={{ color: colors.text.primary }}
              >
                Student Portal
              </h1>
            </div>

            <div className="flex items-center space-x-4">
              <button
                className="relative p-2 rounded-lg transition-colors duration-200"
                style={{ backgroundColor: colors.interactive.hover }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor =
                    colors.interactive.active;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor =
                    colors.interactive.hover;
                }}
              >
                <Bell size={20} style={{ color: colors.icon.primary }} />
                <span
                  className="absolute -top-1 -right-1 w-3 h-3 rounded-full text-xs flex items-center justify-center"
                  style={{
                    backgroundColor: colors.status.error,
                    color: "white",
                  }}
                >
                  4
                </span>
              </button>

              <div className="flex items-center space-x-3">
                <img
                  src={studentData.avatar}
                  alt={studentData.name}
                  className="w-8 h-8 rounded-full object-cover"
                />
                <div className="hidden md:block">
                  <p
                    className="text-sm font-medium"
                    style={{ color: colors.text.primary }}
                  >
                    {studentData.name}
                  </p>
                  <p
                    className="text-xs"
                    style={{ color: colors.text.secondary }}
                  >
                    {studentData.studentId}
                  </p>
                </div>
              </div>

              <button
                className="p-2 rounded-lg transition-colors duration-200"
                style={{ backgroundColor: colors.interactive.hover }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = colors.status.errorBg;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor =
                    colors.interactive.hover;
                }}
              >
                <LogOut size={18} style={{ color: colors.icon.primary }} />
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Student Info Card */}
            <div
              className="p-6 rounded-xl border mb-6"
              style={{
                backgroundColor: colors.card.background,
                borderColor: colors.card.border,
              }}
            >
              <div className="text-center">
                <img
                  src={studentData.avatar}
                  alt={studentData.name}
                  className="w-20 h-20 rounded-full object-cover mx-auto mb-4"
                />
                <h3
                  className="font-bold mb-1"
                  style={{ color: colors.text.primary }}
                >
                  {studentData.name}
                </h3>
                <p
                  className="text-sm mb-1"
                  style={{ color: colors.text.accent }}
                >
                  {studentData.studentId}
                </p>
                <p
                  className="text-xs mb-2"
                  style={{ color: colors.text.secondary }}
                >
                  {studentData.class}
                </p>
                <div
                  className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium"
                  style={{
                    backgroundColor: colors.status.successBg,
                    color: colors.status.successText,
                  }}
                >
                  {studentData.house}
                </div>
              </div>
            </div>

            {/* Navigation Menu */}
            <nav
              className="p-4 rounded-xl border"
              style={{
                backgroundColor: colors.card.background,
                borderColor: colors.card.border,
              }}
            >
              <ul className="space-y-2">
                {menuItems.map((item) => (
                  <li key={item.name}>
                    <button
                      onClick={() => setActiveMenuItem(item.name)}
                      className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors duration-200 ${
                        activeMenuItem === item.name ? "font-medium" : ""
                      }`}
                      style={{
                        backgroundColor:
                          activeMenuItem === item.name
                            ? colors.interactive.selected
                            : "transparent",
                        color:
                          activeMenuItem === item.name
                            ? colors.text.accent
                            : colors.text.secondary,
                      }}
                      onMouseEnter={(e) => {
                        if (activeMenuItem !== item.name) {
                          e.currentTarget.style.backgroundColor =
                            colors.interactive.hover;
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (activeMenuItem !== item.name) {
                          e.currentTarget.style.backgroundColor = "transparent";
                        }
                      }}
                    >
                      <item.icon size={18} />
                      <span className="text-sm">{item.name}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Welcome Message */}
            <div
              className="p-6 rounded-xl border mb-8"
              style={{
                backgroundColor: colors.card.backgroundHighlight,
                borderColor: colors.card.border,
              }}
            >
              <h2
                className="text-2xl font-bold mb-2"
                style={{ color: colors.text.primary }}
              >
                Welcome back, {studentData.name.split(" ")[0]}! 👋
              </h2>
              <p className="text-sm" style={{ color: colors.text.secondary }}>
                Academic Year {studentData.academicYear} • {studentData.term}
              </p>
            </div>

            {/* Quick Stats */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {quickStats.map((stat, index) => (
                <div
                  key={index}
                  className="p-6 rounded-xl border"
                  style={{
                    backgroundColor: colors.card.background,
                    borderColor: colors.card.border,
                  }}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center"
                      style={{ backgroundColor: `${stat.color}15` }}
                    >
                      <stat.icon size={20} style={{ color: stat.color }} />
                    </div>
                    <span
                      className="text-xs px-2 py-1 rounded-full"
                      style={{
                        backgroundColor: stat.change.startsWith("+")
                          ? colors.status.successBg
                          : colors.status.warningBg,
                        color: stat.change.startsWith("+")
                          ? colors.status.successText
                          : colors.status.warningText,
                      }}
                    >
                      {stat.change}
                    </span>
                  </div>
                  <p
                    className="text-2xl font-bold mb-1"
                    style={{ color: colors.text.primary }}
                  >
                    {stat.value}
                  </p>
                  <p
                    className="text-xs"
                    style={{ color: colors.text.secondary }}
                  >
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
              {/* Recent Grades */}
              <div
                className="p-6 rounded-xl border"
                style={{
                  backgroundColor: colors.card.background,
                  borderColor: colors.card.border,
                }}
              >
                <div className="flex items-center justify-between mb-6">
                  <h3
                    className="text-lg font-bold"
                    style={{ color: colors.text.primary }}
                  >
                    Recent Grades
                  </h3>
                  <button
                    className="text-sm font-medium transition-colors duration-200"
                    style={{ color: colors.text.accent }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = colors.text.primary;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = colors.text.accent;
                    }}
                  >
                    View All
                  </button>
                </div>

                <div className="space-y-4">
                  {recentGrades.map((grade, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between"
                    >
                      <div>
                        <p
                          className="font-medium"
                          style={{ color: colors.text.primary }}
                        >
                          {grade.subject}
                        </p>
                        <p
                          className="text-xs"
                          style={{ color: colors.text.secondary }}
                        >
                          {grade.date}
                        </p>
                      </div>
                      <div className="text-right">
                        <span
                          className="font-bold"
                          style={{ color: getGradeColor(grade.grade) }}
                        >
                          {grade.grade}
                        </span>
                        <p
                          className="text-xs"
                          style={{ color: colors.text.secondary }}
                        >
                          {grade.score}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Upcoming Events */}
              <div
                className="p-6 rounded-xl border"
                style={{
                  backgroundColor: colors.card.background,
                  borderColor: colors.card.border,
                }}
              >
                <div className="flex items-center justify-between mb-6">
                  <h3
                    className="text-lg font-bold"
                    style={{ color: colors.text.primary }}
                  >
                    Upcoming Events
                  </h3>
                  <Calendar size={20} style={{ color: colors.icon.accent }} />
                </div>

                <div className="space-y-4">
                  {upcomingEvents.map((event, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <div
                        className="w-2 h-2 rounded-full mt-2"
                        style={{
                          backgroundColor: getEventTypeColor(event.type),
                        }}
                      />
                      <div className="flex-1">
                        <p
                          className="font-medium text-sm"
                          style={{ color: colors.text.primary }}
                        >
                          {event.title}
                        </p>
                        <p
                          className="text-xs"
                          style={{ color: colors.text.secondary }}
                        >
                          {event.date} at {event.time}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Notifications */}
            <div
              className="mt-8 p-6 rounded-xl border"
              style={{
                backgroundColor: colors.card.background,
                borderColor: colors.card.border,
              }}
            >
              <div className="flex items-center justify-between mb-6">
                <h3
                  className="text-lg font-bold"
                  style={{ color: colors.text.primary }}
                >
                  Recent Notifications
                </h3>
                <button
                  className="text-sm font-medium transition-colors duration-200"
                  style={{ color: colors.text.accent }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = colors.text.primary;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = colors.text.accent;
                  }}
                >
                  Mark All Read
                </button>
              </div>

              <div className="space-y-4">
                {notifications.map((notification, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div
                      className="w-2 h-2 rounded-full mt-2"
                      style={{ backgroundColor: colors.status.info }}
                    />
                    <div className="flex-1">
                      <p
                        className="text-sm"
                        style={{ color: colors.text.primary }}
                      >
                        {notification.message}
                      </p>
                      <p
                        className="text-xs"
                        style={{ color: colors.text.secondary }}
                      >
                        {notification.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
