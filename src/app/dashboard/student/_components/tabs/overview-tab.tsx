// // import { Calendar, TrendingUp, Brain, Heart, Clock, AlertCircle } from "lucide-react";
// //
// // interface OverviewTabProps {
// //   user: any;
// // }
// //
// // export default function OverviewTab({ user }: OverviewTabProps) {
// //   // Calculate latest scores
// //   const latestPHQ9 = user.phq9Scores?.[0];
// //   const latestGAD7 = user.gad7Scores?.[0];
// //   
// //   // Helper function to get severity level
// //   const getPHQ9Severity = (score: number) => {
// //     if (score >= 20) return { level: 'Severe', color: 'red', bgColor: 'bg-red-100', textColor: 'text-red-800' };
// //     if (score >= 15) return { level: 'Moderately Severe', color: 'orange', bgColor: 'bg-orange-100', textColor: 'text-orange-800' };
// //     if (score >= 10) return { level: 'Moderate', color: 'yellow', bgColor: 'bg-yellow-100', textColor: 'text-yellow-800' };
// //     if (score >= 5) return { level: 'Mild', color: 'green', bgColor: 'bg-green-100', textColor: 'text-green-800' };
// //     return { level: 'Minimal', color: 'blue', bgColor: 'bg-blue-100', textColor: 'text-blue-800' };
// //   };
// //
// //   const getGAD7Severity = (score: number) => {
// //     if (score >= 15) return { level: 'Severe', color: 'red', bgColor: 'bg-red-100', textColor: 'text-red-800' };
// //     if (score >= 10) return { level: 'Moderate', color: 'orange', bgColor: 'bg-orange-100', textColor: 'text-orange-800' };
// //     if (score >= 5) return { level: 'Mild', color: 'yellow', bgColor: 'bg-yellow-100', textColor: 'text-yellow-800' };
// //     return { level: 'Minimal', color: 'green', bgColor: 'bg-green-100', textColor: 'text-green-800' };
// //   };
// //
// //   const phq9Severity = latestPHQ9 ? getPHQ9Severity(latestPHQ9.score) : null;
// //   const gad7Severity = latestGAD7 ? getGAD7Severity(latestGAD7.score) : null;
// //
// //   // Get chat message count from JSON field
// //   const chatMessageCount = user.chatHistory?.messages ? 
// //     (Array.isArray(user.chatHistory.messages) ? user.chatHistory.messages.length : 0) : 0;
// //
// //   return (
// //     <div className="space-y-8">
// //       {/* Quick Stats */}
// //       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
// //         <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
// //           <div className="flex items-center justify-between">
// //             <div>
// //               <div className="text-2xl font-bold text-gray-900">
// //                 {user.phq9Scores?.length || 0}
// //               </div>
// //               <div className="text-sm text-gray-600">PHQ-9 Tests Taken</div>
// //             </div>
// //             <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
// //               <Brain className="w-6 h-6 text-blue-600" />
// //             </div>
// //           </div>
// //         </div>
// //
// //         <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
// //           <div className="flex items-center justify-between">
// //             <div>
// //               <div className="text-2xl font-bold text-gray-900">
// //                 {user.gad7Scores?.length || 0}
// //               </div>
// //               <div className="text-sm text-gray-600">GAD-7 Tests Taken</div>
// //             </div>
// //             <div className="w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center">
// //               <Heart className="w-6 h-6 text-teal-600" />
// //             </div>
// //           </div>
// //         </div>
// //
// //         <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
// //           <div className="flex items-center justify-between">
// //             <div>
// //               <div className="text-2xl font-bold text-gray-900">
// //                 {user.bookings?.length || 0}
// //               </div>
// //               <div className="text-sm text-gray-600">Total Bookings</div>
// //             </div>
// //             <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
// //               <Calendar className="w-6 h-6 text-purple-600" />
// //             </div>
// //           </div>
// //         </div>
// //
// //         <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
// //           <div className="flex items-center justify-between">
// //             <div>
// //               <div className="text-2xl font-bold text-gray-900">
// //                 {chatMessageCount}
// //               </div>
// //               <div className="text-sm text-gray-600">Chat Messages</div>
// //             </div>
// //             <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
// //               <TrendingUp className="w-6 h-6 text-green-600" />
// //             </div>
// //           </div>
// //         </div>
// //       </div>
// //
// //       {/* Latest Screening Results */}
// //       <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
// //         {/* PHQ-9 Results */}
// //         <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8">
// //           <div className="flex items-center justify-between mb-6">
// //             <h3 className="text-xl font-bold text-gray-900">Latest PHQ-9 Depression Screening</h3>
// //             <Brain className="w-6 h-6 text-blue-600" />
// //           </div>
// //           
// //           {latestPHQ9 ? (
// //             <div className="space-y-4">
// //               <div className="flex items-center justify-between">
// //                 <div>
// //                   <div className="text-3xl font-bold text-gray-900">{latestPHQ9.score}/27</div>
// //                   <div className="text-sm text-gray-600">
// //                     Taken on {new Date(latestPHQ9.createdAt).toLocaleDateString()}
// //                   </div>
// //                 </div>
// //                 <div className={`px-4 py-2 rounded-full ${phq9Severity?.bgColor}`}>
// //                   <span className={`font-medium text-sm ${phq9Severity?.textColor}`}>
// //                     {phq9Severity?.level}
// //                   </span>
// //                 </div>
// //               </div>
// //               
// //               <div className="w-full bg-gray-200 rounded-full h-2">
// //                 <div 
// //                   className={`h-2 rounded-full bg-${phq9Severity?.color}-500`}
// //                   style={{ width: `${(latestPHQ9.score / 27) * 100}%` }}
// //                 ></div>
// //               </div>
// //               
// //               <button className="w-full bg-blue-100 hover:bg-blue-200 text-blue-700 font-medium py-3 rounded-xl transition-colors">
// //                 View Detailed Results
// //               </button>
// //             </div>
// //           ) : (
// //             <div className="text-center py-8">
// //               <AlertCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
// //               <p className="text-gray-600 mb-4">No PHQ-9 screening completed yet</p>
// //               <button className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-xl transition-colors">
// //                 Take PHQ-9 Test
// //               </button>
// //             </div>
// //           )}
// //         </div>
// //
// //         {/* GAD-7 Results */}
// //         <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8">
// //           <div className="flex items-center justify-between mb-6">
// //             <h3 className="text-xl font-bold text-gray-900">Latest GAD-7 Anxiety Screening</h3>
// //             <Heart className="w-6 h-6 text-teal-600" />
// //           </div>
// //           
// //           {latestGAD7 ? (
// //             <div className="space-y-4">
// //               <div className="flex items-center justify-between">
// //                 <div>
// //                   <div className="text-3xl font-bold text-gray-900">{latestGAD7.score}/21</div>
// //                   <div className="text-sm text-gray-600">
// //                     Taken on {new Date(latestGAD7.createdAt).toLocaleDateString()}
// //                   </div>
// //                 </div>
// //                 <div className={`px-4 py-2 rounded-full ${gad7Severity?.bgColor}`}>
// //                   <span className={`font-medium text-sm ${gad7Severity?.textColor}`}>
// //                     {gad7Severity?.level}
// //                   </span>
// //                 </div>
// //               </div>
// //               
// //               <div className="w-full bg-gray-200 rounded-full h-2">
// //                 <div 
// //                   className={`h-2 rounded-full bg-${gad7Severity?.color}-500`}
// //                   style={{ width: `${(latestGAD7.score / 21) * 100}%` }}
// //                 ></div>
// //               </div>
// //               
// //               <button className="w-full bg-teal-100 hover:bg-teal-200 text-teal-700 font-medium py-3 rounded-xl transition-colors">
// //                 View Detailed Results
// //               </button>
// //             </div>
// //           ) : (
// //             <div className="text-center py-8">
// //               <AlertCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
// //               <p className="text-gray-600 mb-4">No GAD-7 screening completed yet</p>
// //               <button className="bg-teal-600 hover:bg-teal-700 text-white font-medium py-3 px-6 rounded-xl transition-colors">
// //                 Take GAD-7 Test
// //               </button>
// //             </div>
// //           )}
// //         </div>
// //       </div>
// //
// //       {/* Recent Bookings */}
// //       {user.bookings && user.bookings.length > 0 && (
// //         <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8">
// //           <h3 className="text-xl font-bold text-gray-900 mb-6">Recent Bookings</h3>
// //           <div className="space-y-4">
// //             {user.bookings.slice(0, 3).map((booking: any) => (
// //               <div key={booking.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
// //                 <div className="flex items-center space-x-4">
// //                   <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
// //                     <Calendar className="w-6 h-6 text-purple-600" />
// //                   </div>
// //                   <div>
// //                     <div className="font-medium text-gray-900">
// //                       Booking #{booking.id.slice(0, 8)}
// //                     </div>
// //                     <div className="text-sm text-gray-600">
// //                       {new Date(booking.createdAt).toLocaleDateString()}
// //                     </div>
// //                   </div>
// //                 </div>
// //                 <div className="text-sm text-blue-600 font-medium">
// //                   {booking.status || 'Pending'}
// //                 </div>
// //               </div>
// //             ))}
// //           </div>
// //         </div>
// //       )}
// //
// //       {/* Quick Actions */}
// //       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
// //         <button className="p-6 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl text-white text-left hover:shadow-xl transition-all duration-200">
// //           <Brain className="w-8 h-8 mb-3" />
// //           <h4 className="font-semibold mb-2">Take PHQ-9 Screening</h4>
// //           <p className="text-sm text-blue-100">Assess your depression symptoms</p>
// //         </button>
// //
// //         <button className="p-6 bg-gradient-to-br from-teal-500 to-teal-600 rounded-2xl text-white text-left hover:shadow-xl transition-all duration-200">
// //           <Heart className="w-8 h-8 mb-3" />
// //           <h4 className="font-semibold mb-2">Take GAD-7 Screening</h4>
// //           <p className="text-sm text-teal-100">Evaluate your anxiety levels</p>
// //         </button>
// //
// //         <button className="p-6 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl text-white text-left hover:shadow-xl transition-all duration-200">
// //           <Calendar className="w-8 h-8 mb-3" />
// //           <h4 className="font-semibold mb-2">Book Appointment</h4>
// //           <p className="text-sm text-purple-100">Schedule with a therapist</p>
// //         </button>
// //       </div>
// //     </div>
// //   );
// // }
//
//
//
// "use client";
//
// import { Calendar, Brain, Heart, AlertCircle, Activity, BarChart3, MessageCircle } from "lucide-react";
// import { User } from "next-auth";
// import Link from "next/link";
// import { cn } from "@/lib/utils";
//
// // --- Helper Functions for Styling and Formatting ---
//
// // 1. SSR-safe date formatter to prevent hydration errors.
// function formatDate(dateInput: Date | string): string {
//   const date = new Date(dateInput);
//   return date.toLocaleDateString('en-US', {
//     month: 'long',
//     day: 'numeric',
//     year: 'numeric',
//   });
// }
//
// // 2. Correctly provides full Tailwind class names to avoid JIT purging issues.
// function getSeverityClasses(level: string) {
//   if (level.includes("Severe")) return {
//     bgColor: "bg-red-100", textColor: "text-red-800", borderColor: "border-red-500", progressBarColor: "bg-red-500"
//   };
//   if (level.includes("Moderate")) return {
//     bgColor: "bg-yellow-100", textColor: "text-yellow-800", borderColor: "border-yellow-500", progressBarColor: "bg-yellow-500"
//   };
//   if (level.includes("Mild")) return {
//     bgColor: "bg-blue-100", textColor: "text-blue-800", borderColor: "border-blue-500", progressBarColor: "bg-blue-500"
//   };
//   return { // Minimal
//     bgColor: "bg-green-100", textColor: "text-green-800", borderColor: "border-green-500", progressBarColor: "bg-green-500"
//   };
// }
//
// export default function OverviewTab({ user }: { user: any }) {
//   const latestPHQ9 = user.phq9Scores?.[0];
//   const latestGAD7 = user.gad7Scores?.[0];
//   
//   const phq9Severity = latestPHQ9 ? getSeverityClasses(latestPHQ9.level) : null;
//   const gad7Severity = latestGAD7 ? getSeverityClasses(latestGAD7.level) : null;
//
//   const chatMessageCount = user.chatHistories?.[0]?.messages ? 
//     (Array.isArray(user.chatHistories[0].messages) ? user.chatHistories[0].messages.length : 0) : 0;
//
//   return (
//     <div className="space-y-8">
//       {/* Quick Stats Cards */}
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
//         <StatCard title="PHQ-9 Tests" value={user.phq9Scores?.length || 0} icon={Brain} color="blue" />
//         <StatCard title="GAD-7 Tests" value={user.gad7Scores?.length || 0} icon={Heart} color="teal" />
//         <StatCard title="Bookings Made" value={user.bookings?.length || 0} icon={Calendar} color="purple" />
//         <StatCard title="AI Chats" value={chatMessageCount} icon={MessageCircle} color="green" />
//       </div>
//
//       {/* Latest Screening Results */}
//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
//         <ScreeningResultCard
//           title="Latest PHQ-9 (Depression)"
//           latestScore={latestPHQ9}
//           severity={phq9Severity}
//           maxScore={27}
//           icon={Brain}
//           color="blue"
//           assessmentLink="/self-assessment"
//         />
//         <ScreeningResultCard
//           title="Latest GAD-7 (Anxiety)"
//           latestScore={latestGAD7}
//           severity={gad7Severity}
//           maxScore={21}
//           icon={Heart}
//           color="teal"
//           assessmentLink="/self-assessment"
//         />
//       </div>
//
//       {/* Recent Bookings */}
//       {user.bookings && user.bookings.length > 0 && (
//         <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
//           <h3 className="text-xl font-bold text-gray-800 mb-6">Recent Bookings</h3>
//           <div className="space-y-4">
//             {user.bookings.slice(0, 3).map((booking: any) => (
//               <div key={booking.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-200">
//                 <div className="flex items-center space-x-4">
//                   <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
//                     <Calendar className="w-6 h-6 text-purple-600" />
//                   </div>
//                   <div>
//                     <p className="font-medium text-gray-800">Appointment</p>
//                     <p className="text-sm text-gray-500">
//                       Booked on {formatDate(booking.createdAt)}
//                     </p>
//                   </div>
//                 </div>
//                 <span className="text-sm font-semibold text-blue-600 capitalize">
//                   {booking.status.toLowerCase() || 'Pending'}
//                 </span>
//               </div>
//             ))}
//           </div>
//         </div>
//       )}
//
//       {/* Quick Actions */}
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//         <ActionCard title="Take a Screening" description="Check on your well-being" icon={Activity} link="/self-assessment" />
//         <ActionCard title="Book a Therapist" description="Schedule a confidential session" icon={Calendar} link="/dashboard/student/booking" />
//         <ActionCard title="Talk to AI Assistant" description="Get immediate support, 24/7" icon={MessageCircle} link="/dashboard/student/chat" />
//       </div>
//     </div>
//   );
// }
//
//
// // --- Reusable Sub-components for a Cleaner Layout ---
//
// const StatCard = ({ title, value, icon: Icon, color }: { title: string, value: number, icon: React.ElementType, color: string }) => (
//   <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
//     <div className="flex items-center justify-between">
//       <div>
//         <p className="text-2xl font-bold text-gray-800">{value}</p>
//         <p className="text-sm text-gray-500">{title}</p>
//       </div>
//       <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center", {
//         "bg-blue-100": color === "blue",
//         "bg-teal-100": color === "teal",
//         "bg-purple-100": color === "purple",
//         "bg-green-100": color === "green",
//       })}>
//         <Icon className={cn("w-6 h-6", {
//           "text-blue-600": color === "blue",
//           "text-teal-600": color === "teal",
//           "text-purple-600": color === "purple",
//           "text-green-600": color === "green",
//         })} />
//       </div>
//     </div>
//   </div>
// );
//
// const ScreeningResultCard = ({ title, latestScore, severity, maxScore, icon: Icon, color, assessmentLink }: any) => (
//   <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
//     <div className="flex items-center justify-between mb-6">
//       <h3 className="text-xl font-bold text-gray-800">{title}</h3>
//       <Icon className={cn("w-6 h-6", {
//         "text-blue-600": color === "blue",
//         "text-teal-600": color === "teal",
//       })} />
//     </div>
//     {latestScore ? (
//       <div className="space-y-4">
//         <div className="flex items-center justify-between">
//           <div>
//             <p className="text-3xl font-bold text-gray-800">{latestScore.score}/{maxScore}</p>
//             <p className="text-sm text-gray-500">Taken on {formatDate(latestScore.createdAt)}</p>
//           </div>
//           <span className={cn("px-3 py-1 rounded-full font-medium text-sm", severity?.bgColor, severity?.textColor)}>
//             {latestScore.level}
//           </span>
//         </div>
//         <div className="w-full bg-gray-200 rounded-full h-2.5">
//           <div
//             className={cn("h-2.5 rounded-full", severity?.progressBarColor)}
//             style={{ width: `${(latestScore.score / maxScore) * 100}%` }}
//           ></div>
//         </div>
//         <Link href={assessmentLink}>
//           <span className={cn("w-full block text-center font-medium py-3 rounded-xl transition-colors", {
//             "bg-blue-100 hover:bg-blue-200 text-blue-700": color === "blue",
//             "bg-teal-100 hover:bg-teal-200 text-teal-700": color === "teal",
//           })}>
//             Take New Assessment
//           </span>
//         </Link>
//       </div>
//     ) : (
//       <div className="text-center py-8">
//         <AlertCircle className="w-12 h-12 text-gray-300 mx-auto mb-4" />
//         <p className="text-gray-500 mb-4">No screening completed yet</p>
//         <Link href={assessmentLink}>
//           <span className={cn("font-medium py-2 px-5 rounded-lg transition-colors", {
//             "bg-blue-600 hover:bg-blue-700 text-white": color === "blue",
//             "bg-teal-600 hover:bg-teal-700 text-white": color === "teal",
//           })}>
//             Take Test
//           </span>
//         </Link>
//       </div>
//     )}
//   </div>
// );
//
// const ActionCard = ({ title, description, icon: Icon, link }: any) => (
//   <Link href={link}>
//     <div className="p-6 bg-white rounded-2xl text-left border border-gray-200 hover:border-blue-500 hover:shadow-lg transition-all duration-200 h-full">
//       <Icon className="w-8 h-8 mb-3 text-blue-600" />
//       <h4 className="font-semibold text-gray-800 mb-1">{title}</h4>
//       <p className="text-sm text-gray-500">{description}</p>
//     </div>
//   </Link>
// );


"use client";

import { Calendar, Brain, Heart, AlertCircle, Activity, MessageCircle } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

// --- Helper Functions for Styling and Formatting ---

function formatDate(dateInput: Date | string): string {
  const date = new Date(dateInput);
  return date.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

function getSeverityClasses(level: string) {
  if (level.includes("Severe")) return {
    bgColor: "bg-red-100", textColor: "text-red-800", borderColor: "border-red-500", progressBarColor: "bg-red-500"
  };
  if (level.includes("Moderate")) return {
    bgColor: "bg-yellow-100", textColor: "text-yellow-800", borderColor: "border-yellow-500", progressBarColor: "bg-yellow-500"
  };
  if (level.includes("Mild")) return {
    bgColor: "bg-blue-100", textColor: "text-blue-800", borderColor: "border-blue-500", progressBarColor: "bg-blue-500"
  };
  return { // Minimal
    bgColor: "bg-green-100", textColor: "text-green-800", borderColor: "border-green-500", progressBarColor: "bg-green-500"
  };
}

// MODIFIED: Define props for the component
interface OverviewTabProps {
  user: any;
  setActiveTab: (tabId: string) => void;
}

export default function OverviewTab({ user, setActiveTab }: OverviewTabProps) {
  const latestPHQ9 = user.phq9Scores?.[0];
  const latestGAD7 = user.gad7Scores?.[0];
  
  const phq9Severity = latestPHQ9 ? getSeverityClasses(latestPHQ9.level) : null;
  const gad7Severity = latestGAD7 ? getSeverityClasses(latestGAD7.level) : null;

  const chatMessageCount = user.chatHistories?.[0]?.messages ? 
    (Array.isArray(user.chatHistories[0].messages) ? user.chatHistories[0].messages.length : 0) : 0;

  return (
    <div className="space-y-8">
      {/* Quick Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="PHQ-9 Tests" value={user.phq9Scores?.length || 0} icon={Brain} color="blue" />
        <StatCard title="GAD-7 Tests" value={user.gad7Scores?.length || 0} icon={Heart} color="teal" />
        <StatCard title="Bookings Made" value={user.bookings?.length || 0} icon={Calendar} color="purple" />
        <StatCard title="AI Chats" value={chatMessageCount} icon={MessageCircle} color="green" />
      </div>

      {/* Latest Screening Results */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <ScreeningResultCard
          title="Latest PHQ-9 (Depression)"
          latestScore={latestPHQ9}
          severity={phq9Severity}
          maxScore={27}
          icon={Brain}
          color="blue"
          assessmentLink="/self-assessment"
        />
        <ScreeningResultCard
          title="Latest GAD-7 (Anxiety)"
          latestScore={latestGAD7}
          severity={gad7Severity}
          maxScore={21}
          icon={Heart}
          color="teal"
          assessmentLink="/self-assessment"
        />
      </div>

      {/* Recent Bookings */}
      {user.bookings && user.bookings.length > 0 && (
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
          <h3 className="text-xl font-bold text-gray-800 mb-6">Recent Bookings</h3>
          <div className="space-y-4">
            {user.bookings.slice(0, 3).map((booking: any) => (
              <div key={booking.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-200">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Calendar className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-800">Appointment</p>
                    <p className="text-sm text-gray-500">
                      Booked on {formatDate(booking.createdAt)}
                    </p>
                  </div>
                </div>
                <span className="text-sm font-semibold text-blue-600 capitalize">
                  {booking.status.toLowerCase() || 'Pending'}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <ActionCard title="Take a Screening" description="Check on your well-being" icon={Activity} link="/self-assessment" />
        <ActionCard title="Book a Therapist" description="Schedule a confidential session" icon={Calendar} onClick={() => setActiveTab('booking')} />
        <ActionCard title="Talk to AI Assistant" description="Get immediate support, 24/7" icon={MessageCircle} onClick={() => setActiveTab('chat')} />
      </div>
    </div>
  );
}

// --- Reusable Sub-components for a Cleaner Layout ---

const StatCard = ({ title, value, icon: Icon, color }: { title: string, value: number, icon: React.ElementType, color: string }) => (
  <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-2xl font-bold text-gray-800">{value}</p>
        <p className="text-sm text-gray-500">{title}</p>
      </div>
      <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center", {
        "bg-blue-100": color === "blue",
        "bg-teal-100": color === "teal",
        "bg-purple-100": color === "purple",
        "bg-green-100": color === "green",
      })}>
        <Icon className={cn("w-6 h-6", {
          "text-blue-600": color === "blue",
          "text-teal-600": color === "teal",
          "text-purple-600": color === "purple",
          "text-green-600": color === "green",
        })} />
      </div>
    </div>
  </div>
);

const ScreeningResultCard = ({ title, latestScore, severity, maxScore, icon: Icon, color, assessmentLink }: any) => (
  <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
    <div className="flex items-center justify-between mb-6">
      <h3 className="text-xl font-bold text-gray-800">{title}</h3>
      <Icon className={cn("w-6 h-6", { "text-blue-600": color === "blue", "text-teal-600": color === "teal" })} />
    </div>
    {latestScore ? (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-3xl font-bold text-gray-800">{latestScore.score}/{maxScore}</p>
            <p className="text-sm text-gray-500">Taken on {formatDate(latestScore.createdAt)}</p>
          </div>
          <span className={cn("px-3 py-1 rounded-full font-medium text-sm", severity?.bgColor, severity?.textColor)}>
            {latestScore.level}
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2.5">
          <div className={cn("h-2.5 rounded-full", severity?.progressBarColor)} style={{ width: `${(latestScore.score / maxScore) * 100}%` }}></div>
        </div>
        <Link href={assessmentLink}>
          <span className={cn("w-full block text-center font-medium py-3 rounded-xl transition-colors", {
            "bg-blue-50 hover:bg-blue-100 text-blue-700": color === "blue",
            "bg-teal-50 hover:bg-teal-100 text-teal-700": color === "teal",
          })}>
            Take New Assessment
          </span>
        </Link>
      </div>
    ) : (
      <div className="text-center py-8">
        <AlertCircle className="w-12 h-12 text-gray-300 mx-auto mb-4" />
        <p className="text-gray-500 mb-4">No screening completed yet</p>
        <Link href={assessmentLink}>
          <span className={cn("font-medium py-2 px-5 rounded-lg transition-colors", {
            "bg-blue-600 hover:bg-blue-700 text-white": color === "blue",
            "bg-teal-600 hover:bg-teal-700 text-white": color === "teal",
          })}>
            Take Test
          </span>
        </Link>
      </div>
    )}
  </div>
);

const ActionCard = ({ title, description, icon: Icon, link, onClick }: any) => {
  const content = (
    <div className="p-6 bg-white rounded-2xl text-left border border-gray-200 hover:border-blue-500 hover:shadow-lg transition-all duration-200 h-full">
      <Icon className="w-8 h-8 mb-3 text-blue-600" />
      <h4 className="font-semibold text-gray-800 mb-1">{title}</h4>
      <p className="text-sm text-gray-500">{description}</p>
    </div>
  );

  if (link) {
    return <Link href={link}>{content}</Link>;
  }

  return (
    <button onClick={onClick} className="w-full text-left">
      {content}
    </button>
  );
};

