import { getServerSession } from "next-auth";
import { authOptions } from "@/auth";
import { redirect } from "next/navigation";
import prisma from "@/lib/prisma";
import Image from "next/image";
import Link from "next/link";

export default async function StudentDashboardPage() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    redirect("/sign-in");
  }

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { role: true, email: true, name: true },
  });

  if (!user || user.role !== "STUDENT") {
    redirect("/dashboard-redirect");
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/90 backdrop-blur-md">
        <div className="mx-auto max-w-6xl px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <Link href="/">
                <Image src="/logo.png" alt="Calmly Logo" width={120} height={32} className="h-8 w-auto" />
              </Link>
            </div>

            {/* User Menu */}
            <div className="flex items-center space-x-4">
              <span className="hidden text-sm text-gray-600 sm:block">Welcome back!</span>
              <div className="flex items-center space-x-2 rounded-full bg-gray-50 px-3 py-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-teal-500">
                  <span className="text-sm font-semibold text-white">
                    {user.name?.charAt(0) || user.email?.charAt(0) || "Y"}
                  </span>
                </div>
                <span className="hidden text-sm font-medium text-gray-700 sm:block">{user.name || "Student"}</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-6xl px-6 py-8">
        {/* Welcome Section */}
        <div className="mb-12 text-center">
          <div className="mb-4 inline-flex items-center space-x-2 rounded-full bg-blue-100 px-4 py-2 text-sm font-medium text-blue-800">
            <span>🎓</span>
            <span>Student Portal</span>
          </div>
          <h1 className="mb-4 text-4xl font-bold text-gray-900">Your Student Dashboard</h1>
          <p className="mx-auto max-w-2xl text-lg text-gray-600">
            Your mental health journey starts here. Take control of your wellbeing with our comprehensive support tools.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="mb-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition-shadow hover:shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold text-gray-900">3</div>
                <div className="text-sm text-gray-600">Assessments Completed</div>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-100">
                <svg className="h-6 w-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition-shadow hover:shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold text-gray-900">12</div>
                <div className="text-sm text-gray-600">AI Conversations</div>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100">
                <svg className="h-6 w-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                  />
                </svg>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition-shadow hover:shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold text-gray-900">2</div>
                <div className="text-sm text-gray-600">Upcoming Sessions</div>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-100">
                <svg className="h-6 w-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 7V3a4 4 0 118 0v4m-4 0v12m0 0a4 4 0 01-4-4V7m8 0v12a4 4 0 01-4 4m-4 0a4 4 0 01-4-4V7"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Main Feature Cards */}
        <div className="mb-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* AI Chat Support */}
          <div className="overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-xl transition-all duration-300 hover:shadow-2xl">
            <div className="p-8">
              <div className="mb-6 flex items-start justify-between">
                <div className="flex items-center space-x-3">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-blue-600">
                    <svg className="h-7 w-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                      />
                    </svg>
                  </div>
                </div>
                <div className="inline-flex items-center space-x-2 rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">
                  <div className="h-2 w-2 animate-pulse rounded-full bg-green-500"></div>
                  <span>Available 24/7</span>
                </div>
              </div>

              <h3 className="mb-3 text-xl font-bold text-gray-900">AI Chat Support</h3>
              <p className="mb-6 leading-relaxed text-gray-600">
                Get immediate, confidential support from our AI mental health assistant. Available anytime you need
                someone to talk to.
              </p>

              <button className="w-full rounded-2xl bg-gradient-to-r from-blue-500 to-blue-600 py-4 font-semibold text-white shadow-lg transition-all duration-200 hover:from-blue-600 hover:to-blue-700 hover:shadow-xl">
                Start Conversation
              </button>
            </div>
          </div>

          {/* Mental Health Screening */}
          <div className="overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-xl transition-all duration-300 hover:shadow-2xl">
            <div className="p-8">
              <div className="mb-6 flex items-start justify-between">
                <div className="flex items-center space-x-3">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-500 to-teal-600">
                    <svg className="h-7 w-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                      />
                    </svg>
                  </div>
                </div>
                <div className="inline-flex items-center space-x-2 rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700">
                  <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span>100% Confidential</span>
                </div>
              </div>

              <h3 className="mb-3 text-xl font-bold text-gray-900">Mental Health Screening</h3>
              <p className="mb-6 leading-relaxed text-gray-600">
                Take clinically validated PHQ-9 and GAD-7 assessments to understand your mental health privately and
                securely.
              </p>

              <button className="w-full rounded-2xl bg-gradient-to-r from-teal-500 to-teal-600 py-4 font-semibold text-white shadow-lg transition-all duration-200 hover:from-teal-600 hover:to-teal-700 hover:shadow-xl">
                Take Assessment
              </button>
            </div>
          </div>

          {/* Book Counselor */}
          <div className="overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-xl transition-all duration-300 hover:shadow-2xl">
            <div className="p-8">
              <div className="mb-6 flex items-start justify-between">
                <div className="flex items-center space-x-3">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-500 to-purple-600">
                    <svg className="h-7 w-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z"
                      />
                    </svg>
                  </div>
                </div>
                <div className="inline-flex items-center space-x-2 rounded-full bg-purple-100 px-3 py-1 text-xs font-medium text-purple-700">
                  <span>Licensed Professionals</span>
                </div>
              </div>

              <h3 className="mb-3 text-xl font-bold text-gray-900">Book Counselor</h3>
              <p className="mb-6 leading-relaxed text-gray-600">
                Schedule confidential sessions with certified therapists who specialize in student mental health and
                wellbeing.
              </p>

              <button className="w-full rounded-2xl bg-gradient-to-r from-purple-500 to-purple-600 py-4 font-semibold text-white shadow-lg transition-all duration-200 hover:from-purple-600 hover:to-purple-700 hover:shadow-xl">
                View Available Slots
              </button>
            </div>
          </div>
        </div>

        {/* Quick Access */}
        <div className="rounded-3xl border border-gray-100 bg-white p-8 shadow-xl">
          <h2 className="mb-6 text-2xl font-bold text-gray-900">Quick Access</h2>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            <button className="group rounded-2xl bg-gray-50 p-6 text-center transition-all duration-200 hover:bg-red-50">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-red-100 transition-colors group-hover:bg-red-200">
                <svg className="h-6 w-6 text-red-600" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <div className="font-medium text-gray-900">Crisis Support</div>
            </button>

            <button className="group rounded-2xl bg-gray-50 p-6 text-center transition-all duration-200 hover:bg-blue-50">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 transition-colors group-hover:bg-blue-200">
                <svg className="h-6 w-6 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M18 13V5a2 2 0 00-2-2H4a2 2 0 00-2 2v8a2 2 0 002 2h3l3 3 3-3h3a2 2 0 002-2zM5 7a1 1 0 011-1h8a1 1 0 110 2H6a1 1 0 01-1-1zm1 3a1 1 0 100 2h3a1 1 0 100-2H6z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <div className="font-medium text-gray-900">Peer Forum</div>
            </button>

            <button className="group rounded-2xl bg-gray-50 p-6 text-center transition-all duration-200 hover:bg-green-50">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-green-100 transition-colors group-hover:bg-green-200">
                <svg className="h-6 w-6 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <div className="font-medium text-gray-900">My Schedule</div>
            </button>

            <button className="group rounded-2xl bg-gray-50 p-6 text-center transition-all duration-200 hover:bg-purple-50">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-purple-100 transition-colors group-hover:bg-purple-200">
                <svg className="h-6 w-6 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <div className="font-medium text-gray-900">Resources</div>
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
