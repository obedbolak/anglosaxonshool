// components/auth/RegisterForm.tsx
"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useThemeColors } from "../../hooks/useThemeColors";
import {
  User,
  Mail,
  Phone,
  Lock,
  Eye,
  EyeOff,
  UserPlus,
  AlertCircle,
  CheckCircle,
  Users,
  GraduationCap,
} from "lucide-react";

const registrationTypes = [
  {
    value: "parent",
    label: "Parent/Guardian Registration",
    icon: Users,
    description: "Register to monitor your child's academic progress",
    requirements: [
      "Valid ID",
      "Child's student information",
      "Contact details",
    ],
  },
  {
    value: "prospective-parent",
    label: "Prospective Parent",
    icon: GraduationCap,
    description: "Interested in enrolling your child",
    requirements: [
      "Contact information",
      "Child's academic background",
      "Admission inquiry",
    ],
  },
];

interface FormData {
  registrationType: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
  studentId: string;
  childName: string;
  relationship: string;
  agreeToTerms: boolean;
  agreeToPrivacy: boolean;
}

export function RegisterForm() {
  const colors = useThemeColors();
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    registrationType: "parent",
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    studentId: "",
    childName: "",
    relationship: "parent",
    agreeToTerms: false,
    agreeToPrivacy: false,
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]:
        type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    }));

    // Clear specific error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validateStep = (step: number): boolean => {
    const newErrors: Record<string, string> = {};

    if (step === 1) {
      if (!formData.registrationType) {
        newErrors.registrationType = "Please select a registration type";
      }
    } else if (step === 2) {
      if (!formData.firstName.trim())
        newErrors.firstName = "First name is required";
      if (!formData.lastName.trim())
        newErrors.lastName = "Last name is required";
      if (!formData.email.trim()) {
        newErrors.email = "Email is required";
      } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
        newErrors.email = "Please enter a valid email";
      }
      if (!formData.phone.trim()) {
        newErrors.phone = "Phone number is required";
      } else if (
        !/^\+?[1-9]\d{1,14}$/.test(formData.phone.replace(/\s/g, ""))
      ) {
        newErrors.phone = "Please enter a valid phone number";
      }
    } else if (step === 3) {
      if (formData.registrationType === "parent") {
        if (!formData.studentId.trim())
          newErrors.studentId = "Student ID is required";
        if (!formData.childName.trim())
          newErrors.childName = "Child's name is required";
        if (!formData.relationship)
          newErrors.relationship = "Relationship is required";
      }
    } else if (step === 4) {
      if (!formData.password) {
        newErrors.password = "Password is required";
      } else if (formData.password.length < 8) {
        newErrors.password = "Password must be at least 8 characters";
      }
      if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = "Passwords do not match";
      }
      if (!formData.agreeToTerms) {
        newErrors.agreeToTerms = "You must agree to the terms and conditions";
      }
      if (!formData.agreeToPrivacy) {
        newErrors.agreeToPrivacy = "You must agree to the privacy policy";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handleBack = () => {
    setCurrentStep((prev) => prev - 1);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep(currentStep)) return;

    setLoading(true);
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // Mock successful registration
      router.push("/registration-success");
    } catch (err) {
      setErrors({ submit: "Registration failed. Please try again." });
    } finally {
      setLoading(false);
    }
  };

  const totalSteps = 4;
  const progress = (currentStep / totalSteps) * 100;

  return (
    <section
      className="min-h-screen flex items-center justify-center py-12 px-4"
      style={{ backgroundColor: colors.background.secondary }}
    >
      <div className="max-w-2xl w-full">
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
            Create Your Account
          </h1>
          <p className="text-sm" style={{ color: colors.text.secondary }}>
            Join the CTK Anglo-Saxon community
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <span
              className="text-sm font-medium"
              style={{ color: colors.text.primary }}
            >
              Step {currentStep} of {totalSteps}
            </span>
            <span className="text-sm" style={{ color: colors.text.secondary }}>
              {Math.round(progress)}% Complete
            </span>
          </div>
          <div
            className="w-full h-2 rounded-full"
            style={{ backgroundColor: colors.interactive.disabled }}
          >
            <div
              className="h-2 rounded-full transition-all duration-300"
              style={{
                backgroundColor: colors.button.primary.bg,
                width: `${progress}%`,
              }}
            />
          </div>
        </div>

        {/* Registration Form */}
        <div
          className="p-8 rounded-2xl border shadow-lg"
          style={{
            backgroundColor: colors.card.background,
            borderColor: colors.card.border,
          }}
        >
          <form onSubmit={handleSubmit}>
            {/* Step 1: Registration Type */}
            {currentStep === 1 && (
              <div className="space-y-6">
                <h2
                  className="text-xl font-bold text-center"
                  style={{ color: colors.text.primary }}
                >
                  Choose Registration Type
                </h2>

                <div className="space-y-4">
                  {registrationTypes.map((type) => (
                    <label
                      key={type.value}
                      className={`block p-4 rounded-lg border cursor-pointer transition-all duration-200 ${
                        formData.registrationType === type.value ? "ring-2" : ""
                      }`}
                      style={{
                        backgroundColor:
                          formData.registrationType === type.value
                            ? colors.interactive.selected
                            : colors.card.backgroundElevated,
                        borderColor:
                          formData.registrationType === type.value
                            ? colors.border.accent
                            : colors.border.secondary,
                        boxShadow:
                          formData.registrationType === type.value
                            ? `0 0 0 2px ${colors.border.accent}40` // 40 adds opacity
                            : "none",
                      }}
                    >
                      <input
                        type="radio"
                        name="registrationType"
                        value={type.value}
                        checked={formData.registrationType === type.value}
                        onChange={handleInputChange}
                        className="sr-only"
                      />
                      <div className="flex items-start space-x-3">
                        <type.icon
                          size={24}
                          style={{ color: colors.icon.accent }}
                          className="mt-1"
                        />
                        <div className="flex-1">
                          <h3
                            className="font-semibold mb-1"
                            style={{ color: colors.text.primary }}
                          >
                            {type.label}
                          </h3>
                          <p
                            className="text-sm mb-3"
                            style={{ color: colors.text.secondary }}
                          >
                            {type.description}
                          </p>
                          <div className="text-xs">
                            <span
                              style={{ color: colors.text.accent }}
                              className="font-medium"
                            >
                              Requirements:
                            </span>
                            <ul className="mt-1 space-y-1">
                              {type.requirements.map((req, index) => (
                                <li
                                  key={index}
                                  className="flex items-center space-x-2"
                                >
                                  <CheckCircle
                                    size={12}
                                    style={{ color: colors.status.success }}
                                  />
                                  <span
                                    style={{ color: colors.text.secondary }}
                                  >
                                    {req}
                                  </span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    </label>
                  ))}
                </div>
                {errors.registrationType && (
                  <p
                    className="text-sm flex items-center space-x-2"
                    style={{ color: colors.status.error }}
                  >
                    <AlertCircle size={16} />
                    <span>{errors.registrationType}</span>
                  </p>
                )}
              </div>
            )}

            {/* Step 2: Personal Information */}
            {currentStep === 2 && (
              <div className="space-y-6">
                <h2
                  className="text-xl font-bold text-center"
                  style={{ color: colors.text.primary }}
                >
                  Personal Information
                </h2>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="firstName"
                      className="block text-sm font-medium mb-2"
                      style={{ color: colors.text.primary }}
                    >
                      First Name *
                    </label>
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 rounded-lg border"
                      style={{
                        backgroundColor: colors.input.background,
                        borderColor: errors.firstName
                          ? colors.status.error
                          : colors.input.border,
                        color: colors.input.text,
                      }}
                      placeholder="Enter your first name"
                    />
                    {errors.firstName && (
                      <p
                        className="text-xs mt-1"
                        style={{ color: colors.status.error }}
                      >
                        {errors.firstName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="lastName"
                      className="block text-sm font-medium mb-2"
                      style={{ color: colors.text.primary }}
                    >
                      Last Name *
                    </label>
                    <input
                      type="text"
                      id="lastName"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 rounded-lg border"
                      style={{
                        backgroundColor: colors.input.background,
                        borderColor: errors.lastName
                          ? colors.status.error
                          : colors.input.border,
                        color: colors.input.text,
                      }}
                      placeholder="Enter your last name"
                    />
                    {errors.lastName && (
                      <p
                        className="text-xs mt-1"
                        style={{ color: colors.status.error }}
                      >
                        {errors.lastName}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium mb-2"
                    style={{ color: colors.text.primary }}
                  >
                    Email Address *
                  </label>
                  <div className="relative">
                    <Mail
                      size={20}
                      style={{ color: colors.icon.secondary }}
                      className="absolute left-3 top-1/2 transform -translate-y-1/2"
                    />
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full pl-10 pr-4 py-3 rounded-lg border"
                      style={{
                        backgroundColor: colors.input.background,
                        borderColor: errors.email
                          ? colors.status.error
                          : colors.input.border,
                        color: colors.input.text,
                      }}
                      placeholder="your.email@example.com"
                    />
                  </div>
                  {errors.email && (
                    <p
                      className="text-xs mt-1"
                      style={{ color: colors.status.error }}
                    >
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-medium mb-2"
                    style={{ color: colors.text.primary }}
                  >
                    Phone Number *
                  </label>
                  <div className="relative">
                    <Phone
                      size={20}
                      style={{ color: colors.icon.secondary }}
                      className="absolute left-3 top-1/2 transform -translate-y-1/2"
                    />
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full pl-10 pr-4 py-3 rounded-lg border"
                      style={{
                        backgroundColor: colors.input.background,
                        borderColor: errors.phone
                          ? colors.status.error
                          : colors.input.border,
                        color: colors.input.text,
                      }}
                      placeholder="+237 6XX XXX XXX"
                    />
                  </div>
                  {errors.phone && (
                    <p
                      className="text-xs mt-1"
                      style={{ color: colors.status.error }}
                    >
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* Step 3: Student Information (for parents only) */}
            {currentStep === 3 && (
              <div className="space-y-6">
                <h2
                  className="text-xl font-bold text-center"
                  style={{ color: colors.text.primary }}
                >
                  {formData.registrationType === "parent"
                    ? "Student Information"
                    : "Additional Information"}
                </h2>

                {formData.registrationType === "parent" ? (
                  <>
                    <div>
                      <label
                        htmlFor="studentId"
                        className="block text-sm font-medium mb-2"
                        style={{ color: colors.text.primary }}
                      >
                        Student ID *
                      </label>
                      <input
                        type="text"
                        id="studentId"
                        name="studentId"
                        value={formData.studentId}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 rounded-lg border"
                        style={{
                          backgroundColor: colors.input.background,
                          borderColor: errors.studentId
                            ? colors.status.error
                            : colors.input.border,
                          color: colors.input.text,
                        }}
                        placeholder="e.g., STU2024001"
                      />
                      {errors.studentId && (
                        <p
                          className="text-xs mt-1"
                          style={{ color: colors.status.error }}
                        >
                          {errors.studentId}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="childName"
                        className="block text-sm font-medium mb-2"
                        style={{ color: colors.text.primary }}
                      >
                        Child's Full Name *
                      </label>
                      <input
                        type="text"
                        id="childName"
                        name="childName"
                        value={formData.childName}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 rounded-lg border"
                        style={{
                          backgroundColor: colors.input.background,
                          borderColor: errors.childName
                            ? colors.status.error
                            : colors.input.border,
                          color: colors.input.text,
                        }}
                        placeholder="Enter child's full name"
                      />
                      {errors.childName && (
                        <p
                          className="text-xs mt-1"
                          style={{ color: colors.status.error }}
                        >
                          {errors.childName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="relationship"
                        className="block text-sm font-medium mb-2"
                        style={{ color: colors.text.primary }}
                      >
                        Relationship to Student *
                      </label>
                      <select
                        id="relationship"
                        name="relationship"
                        value={formData.relationship}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 rounded-lg border"
                        style={{
                          backgroundColor: colors.input.background,
                          borderColor: errors.relationship
                            ? colors.status.error
                            : colors.input.border,
                          color: colors.input.text,
                        }}
                      >
                        <option value="parent">Parent</option>
                        <option value="guardian">Guardian</option>
                        <option value="grandparent">Grandparent</option>
                        <option value="uncle">Uncle</option>
                        <option value="aunt">Aunt</option>
                        <option value="other">Other</option>
                      </select>
                      {errors.relationship && (
                        <p
                          className="text-xs mt-1"
                          style={{ color: colors.status.error }}
                        >
                          {errors.relationship}
                        </p>
                      )}
                    </div>
                  </>
                ) : (
                  <div
                    className="p-6 rounded-lg border text-center"
                    style={{
                      backgroundColor: colors.status.infoBg,
                      borderColor: colors.status.infoBorder,
                    }}
                  >
                    <GraduationCap
                      size={48}
                      style={{ color: colors.status.info }}
                      className="mx-auto mb-4"
                    />
                    <h3
                      className="text-lg font-semibold mb-2"
                      style={{ color: colors.status.infoText }}
                    >
                      Welcome Prospective Parent!
                    </h3>
                    <p
                      className="text-sm"
                      style={{ color: colors.status.infoText }}
                    >
                      After registration, our admissions team will contact you
                      to discuss enrollment opportunities and answer any
                      questions about our programs.
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Step 4: Password & Agreements */}
            {currentStep === 4 && (
              <div className="space-y-6">
                <h2
                  className="text-xl font-bold text-center"
                  style={{ color: colors.text.primary }}
                >
                  Security & Agreements
                </h2>

                <div>
                  <label
                    htmlFor="password"
                    className="block text-sm font-medium mb-2"
                    style={{ color: colors.text.primary }}
                  >
                    Password *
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
                      className="w-full pl-10 pr-12 py-3 rounded-lg border"
                      style={{
                        backgroundColor: colors.input.background,
                        borderColor: errors.password
                          ? colors.status.error
                          : colors.input.border,
                        color: colors.input.text,
                      }}
                      placeholder="Create a strong password"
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
                  {errors.password && (
                    <p
                      className="text-xs mt-1"
                      style={{ color: colors.status.error }}
                    >
                      {errors.password}
                    </p>
                  )}
                  <p
                    className="text-xs mt-1"
                    style={{ color: colors.text.secondary }}
                  >
                    Password must be at least 8 characters long
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="confirmPassword"
                    className="block text-sm font-medium mb-2"
                    style={{ color: colors.text.primary }}
                  >
                    Confirm Password *
                  </label>
                  <div className="relative">
                    <Lock
                      size={20}
                      style={{ color: colors.icon.secondary }}
                      className="absolute left-3 top-1/2 transform -translate-y-1/2"
                    />
                    <input
                      type={showConfirmPassword ? "text" : "password"}
                      id="confirmPassword"
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleInputChange}
                      className="w-full pl-10 pr-12 py-3 rounded-lg border"
                      style={{
                        backgroundColor: colors.input.background,
                        borderColor: errors.confirmPassword
                          ? colors.status.error
                          : colors.input.border,
                        color: colors.input.text,
                      }}
                      placeholder="Confirm your password"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setShowConfirmPassword(!showConfirmPassword)
                      }
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 p-1"
                      style={{ color: colors.icon.secondary }}
                    >
                      {showConfirmPassword ? (
                        <EyeOff size={18} />
                      ) : (
                        <Eye size={18} />
                      )}
                    </button>
                  </div>
                  {errors.confirmPassword && (
                    <p
                      className="text-xs mt-1"
                      style={{ color: colors.status.error }}
                    >
                      {errors.confirmPassword}
                    </p>
                  )}
                </div>

                <div className="space-y-4">
                  <label className="flex items-start space-x-3">
                    <input
                      type="checkbox"
                      name="agreeToTerms"
                      checked={formData.agreeToTerms}
                      onChange={handleInputChange}
                      className="w-4 h-4 mt-1 rounded border"
                      style={{
                        backgroundColor: formData.agreeToTerms
                          ? colors.button.primary.bg
                          : colors.input.background,
                        borderColor: errors.agreeToTerms
                          ? colors.status.error
                          : formData.agreeToTerms
                          ? colors.button.primary.bg
                          : colors.input.border,
                      }}
                    />
                    <span
                      className="text-sm"
                      style={{ color: colors.text.secondary }}
                    >
                      I agree to the{" "}
                      <Link
                        href="/terms"
                        className="underline transition-colors duration-200"
                        style={{ color: colors.text.accent }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.color = colors.text.primary;
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.color = colors.text.accent;
                        }}
                      >
                        Terms and Conditions
                      </Link>
                    </span>
                  </label>
                  {errors.agreeToTerms && (
                    <p
                      className="text-xs"
                      style={{ color: colors.status.error }}
                    >
                      {errors.agreeToTerms}
                    </p>
                  )}

                  <label className="flex items-start space-x-3">
                    <input
                      type="checkbox"
                      name="agreeToPrivacy"
                      checked={formData.agreeToPrivacy}
                      onChange={handleInputChange}
                      className="w-4 h-4 mt-1 rounded border"
                      style={{
                        backgroundColor: formData.agreeToPrivacy
                          ? colors.button.primary.bg
                          : colors.input.background,
                        borderColor: errors.agreeToPrivacy
                          ? colors.status.error
                          : formData.agreeToPrivacy
                          ? colors.button.primary.bg
                          : colors.input.border,
                      }}
                    />
                    <span
                      className="text-sm"
                      style={{ color: colors.text.secondary }}
                    >
                      I agree to the{" "}
                      <Link
                        href="/privacy"
                        className="underline transition-colors duration-200"
                        style={{ color: colors.text.accent }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.color = colors.text.primary;
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.color = colors.text.accent;
                        }}
                      >
                        Privacy Policy
                      </Link>
                    </span>
                  </label>
                  {errors.agreeToPrivacy && (
                    <p
                      className="text-xs"
                      style={{ color: colors.status.error }}
                    >
                      {errors.agreeToPrivacy}
                    </p>
                  )}
                </div>

                {errors.submit && (
                  <div
                    className="p-4 rounded-lg border flex items-center space-x-3"
                    style={{
                      backgroundColor: colors.status.errorBg,
                      borderColor: colors.status.errorBorder,
                    }}
                  >
                    <AlertCircle
                      size={20}
                      style={{ color: colors.status.error }}
                    />
                    <span
                      className="text-sm"
                      style={{ color: colors.status.errorText }}
                    >
                      {errors.submit}
                    </span>
                  </div>
                )}
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-8">
              {currentStep > 1 && (
                <button
                  type="button"
                  onClick={handleBack}
                  className="px-6 py-2 rounded-lg font-medium transition-colors duration-200"
                  style={{
                    backgroundColor: colors.button.secondary.bg,
                    color: colors.button.secondary.text,
                    border: `1px solid ${colors.button.secondary.border}`,
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor =
                      colors.button.secondary.bgHover;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor =
                      colors.button.secondary.bg;
                  }}
                >
                  Back
                </button>
              )}

              {currentStep < totalSteps ? (
                <button
                  type="button"
                  onClick={handleNext}
                  className="ml-auto px-6 py-2 rounded-lg font-medium transition-colors duration-200"
                  style={{
                    backgroundColor: colors.button.primary.bg,
                    color: colors.button.primary.text,
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor =
                      colors.button.primary.bgHover;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor =
                      colors.button.primary.bg;
                  }}
                >
                  Next
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={loading}
                  className="ml-auto flex items-center px-6 py-2 rounded-lg font-medium transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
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
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Creating Account...
                    </>
                  ) : (
                    <>
                      <UserPlus size={18} className="mr-2" />
                      Create Account
                    </>
                  )}
                </button>
              )}
            </div>
          </form>

          {/* Footer */}
          <div className="mt-6 text-center">
            <p className="text-sm" style={{ color: colors.text.secondary }}>
              Already have an account?{" "}
              <Link
                href="/login"
                className="font-medium transition-colors duration-200"
                style={{ color: colors.text.accent }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = colors.text.primary;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = colors.text.accent;
                }}
              >
                Sign in here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
