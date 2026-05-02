import { Link, useLocation } from "wouter";
import { useState, useRef, useEffect } from "react";
import { User, Bell, Square, CheckSquare, Calendar, Clock } from "lucide-react";
import logoImage from "@assets/ChatGPT Image May 24, 2025, 09_40_14 PM.png";
import { assignments } from "@/data/assignmentsData";
import type { Assignment } from "@/data/assignmentsData";
import AssignmentViewModal from "@/components/AssignmentViewModal";

export default function Header() {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [virtualPracticeOpen, setVirtualPracticeOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [readIds, setReadIds] = useState<Set<number>>(new Set());
  const [selectedAssignment, setSelectedAssignment] = useState<Assignment | null>(null);
  const notifRef = useRef<HTMLDivElement>(null);

  const unreadCount = assignments.filter(a => !readIds.has(a.id)).length;

  const toggleRead = (e: React.MouseEvent, id: number) => {
    e.stopPropagation();
    setReadIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleNotifClick = (a: Assignment) => {
    setReadIds(prev => { const next = new Set(prev); next.add(a.id); return next; });
    setNotifOpen(false);
    setSelectedAssignment(a);
  };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setNotifOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <>
      {selectedAssignment && (
        <AssignmentViewModal a={selectedAssignment} onClose={() => setSelectedAssignment(null)} />
      )}

      <header className="bg-gradient-to-r from-teal-600 via-teal-700 to-teal-600 text-white shadow-lg mb-2 border-b border-teal-500/30">
        <div className="container mx-auto px-4 py-2 flex justify-between items-center">
          {/* Logo */}
          <Link href="/">
            <div className="flex items-center space-x-2">
              <img
                src={logoImage}
                alt="VAI Logo"
                className="w-8 h-8 object-contain filter brightness-110"
              />
              <h1 className="text-xl font-bold cursor-pointer whitespace-nowrap bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                Writing AI-Hub
              </h1>
            </div>
          </Link>

          <div className="flex-grow"></div>

          {/* Main Navigation - Desktop */}
          <nav className="hidden lg:flex items-center mr-6">
            <div className="flex items-center space-x-1 bg-teal-800/30 rounded-xl p-1 backdrop-blur-sm">
              <Link href="/">
                <button className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${location === "/" ? "bg-white text-teal-700 shadow-lg transform scale-105 font-semibold" : "text-teal-100 hover:text-white hover:bg-teal-600/50"}`}>
                  Home
                </button>
              </Link>
              <Link href="/about">
                <button className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${location === "/about" ? "bg-white text-teal-700 shadow-lg transform scale-105 font-semibold" : "text-teal-100 hover:text-white hover:bg-teal-600/50"}`}>
                  About Us
                </button>
              </Link>
              {/* Virtual Practice Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setVirtualPracticeOpen(true)}
                onMouseLeave={() => setVirtualPracticeOpen(false)}
              >
                <button
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                    location === "/writing-practice" || location === "/writing-task-1"
                      ? "bg-white text-teal-700 shadow-lg transform scale-105 font-semibold"
                      : "text-teal-100 hover:text-white hover:bg-teal-600/50"
                  }`}
                >
                  Virtual Practice
                </button>
                {virtualPracticeOpen && (
                  <div className="absolute top-full left-1/2 transform -translate-x-1/2 pt-1 z-50">
                    <div className="w-48 h-1 bg-transparent"></div>
                    <div className="w-48 bg-white rounded-lg shadow-lg border border-gray-100 py-2">
                      <div className="absolute -top-2 left-1/2 transform -translate-x-1/2">
                        <div className="w-4 h-4 bg-white border-l border-t border-gray-100 rotate-45"></div>
                      </div>
                      <Link href="/writing-task-1">
                        <button
                          className="w-full text-left px-4 py-2.5 text-sm text-gray-700 hover:bg-teal-50 hover:text-teal-700 transition-colors duration-150"
                          onClick={() => setVirtualPracticeOpen(false)}
                        >
                          Writing Task 1
                        </button>
                      </Link>
                      <Link href="/writing-practice">
                        <button
                          className="w-full text-left px-4 py-2.5 text-sm text-gray-700 hover:bg-teal-50 hover:text-teal-700 transition-colors duration-150"
                          onClick={() => setVirtualPracticeOpen(false)}
                        >
                          Writing Task 2
                        </button>
                      </Link>
                    </div>
                  </div>
                )}
              </div>
              <Link href="/essay-grading?task=task1">
                <button className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${location === "/essay-grading" ? "bg-white text-teal-700 shadow-lg transform scale-105 font-semibold" : "text-teal-100 hover:text-white hover:bg-teal-600/50"}`}>
                  Essay Grading
                </button>
              </Link>
              <Link href="/exam-library">
                <button className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${location === "/exam-library" ? "bg-white text-teal-700 shadow-lg transform scale-105 font-semibold" : "text-teal-100 hover:text-white hover:bg-teal-600/50"}`}>
                  Exam Library
                </button>
              </Link>
              <Link href="/onboarding">
                <button className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${location === "/onboarding" || location === "/virtual-exam" ? "bg-white text-teal-700 shadow-lg transform scale-105 font-semibold" : "text-teal-100 hover:text-white hover:bg-teal-600/50"}`}>
                  Virtual Exam
                </button>
              </Link>
              <Link href="/progress-tracking">
                <button className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${location === "/progress-tracking" ? "bg-white text-teal-700 shadow-lg transform scale-105 font-semibold" : "text-teal-100 hover:text-white hover:bg-teal-600/50"}`}>
                  Progress Tracking
                </button>
              </Link>
              <Link href="/your-assignment">
                <button className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${location === "/your-assignment" ? "bg-white text-teal-700 shadow-lg transform scale-105 font-semibold" : "text-teal-100 hover:text-white hover:bg-teal-600/50"}`}>
                  Assignment
                </button>
              </Link>
              <Link href="/wordpress-demo">
                <button className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${location === "/wordpress-demo" ? "bg-white text-teal-700 shadow-lg transform scale-105 font-semibold" : "text-teal-100 hover:text-white hover:bg-teal-600/50"}`}>
                  Blog
                </button>
              </Link>
            </div>
          </nav>

          {/* User Actions */}
          <div className="flex items-center gap-3 ml-2">
            {/* Notification Bell */}
            <div className="relative" ref={notifRef}>
              <button
                onClick={() => setNotifOpen(v => !v)}
                className="relative flex items-center justify-center w-9 h-9 rounded-lg bg-teal-800/40 hover:bg-teal-800/60 transition-colors"
                aria-label="Thông báo"
              >
                <Bell size={18} className="text-white" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 flex items-center justify-center bg-red-500 text-white text-[10px] font-bold rounded-full">
                    {unreadCount}
                  </span>
                )}
              </button>

              {/* Notification Dropdown */}
              {notifOpen && (
                <div className="absolute right-0 top-full mt-2 w-[380px] bg-white rounded-2xl shadow-2xl border border-gray-100 z-[100] overflow-hidden">
                  {/* Dropdown Header */}
                  <div className="flex items-center justify-between px-5 py-3.5 border-b border-gray-100">
                    <h4 className="text-sm font-bold text-gray-900">Thông báo</h4>
                    {unreadCount > 0 && (
                      <span className="text-xs text-teal-600 font-semibold">{unreadCount} chưa đọc</span>
                    )}
                  </div>

                  {/* Notification List */}
                  <div className="max-h-[420px] overflow-y-auto" style={{ scrollbarWidth: "thin" }}>
                    {assignments.map(a => {
                      const isRead = readIds.has(a.id);
                      const isUrgent = a.trangThai === "Quá hạn" || a.trangThai === "Nộp muộn";
                      const isDone = a.trangThai === "Đã nộp" || a.trangThai === "Nộp muộn";
                      const isUnfinished = a.trangThai === "Chưa làm" || a.trangThai === "Quá hạn";

                      const notifTitle = isDone
                        ? (a.loai === "Bài thi" ? "Bài thi đã làm" : "Bài tập đã làm")
                        : (a.loai === "Bài thi" ? "Bạn có bài thi mới" : "Bạn có bài tập mới");

                      const titleColor = isDone
                        ? "#6B7280"
                        : (a.loai === "Bài thi" ? "#7C3AED" : "#2563EB");

                      return (
                        <div
                          key={a.id}
                          onClick={() => handleNotifClick(a)}
                          className={`flex items-start gap-3 px-5 py-4 border-b border-gray-50 cursor-pointer transition-colors hover:bg-gray-50 ${!isRead ? "bg-blue-50/40" : "bg-white"}`}
                        >
                          {/* Left dot */}
                          <div className="mt-1 shrink-0">
                            {!isRead ? (
                              <div className="w-2 h-2 rounded-full bg-blue-500" />
                            ) : (
                              <div className="w-2 h-2 rounded-full bg-gray-200" />
                            )}
                          </div>

                          {/* Content */}
                          <div className="flex-1 min-w-0">
                            <div className="mb-0.5">
                              {isUnfinished ? (
                                <span
                                  className="inline-block text-xs font-bold px-2.5 py-0.5 rounded-full"
                                  style={{
                                    color: titleColor,
                                    backgroundColor: a.loai === "Bài thi" ? "#EDE9FE" : "#DBEAFE",
                                  }}
                                >
                                  {notifTitle}
                                </span>
                              ) : (
                                <span className="text-xs font-semibold" style={{ color: titleColor }}>
                                  {notifTitle}
                                </span>
                              )}
                            </div>
                            <p className={`text-sm font-semibold truncate ${isRead ? "text-gray-600" : "text-gray-900"}`}>
                              {a.ten}
                            </p>
                            <div className="flex items-center gap-3 mt-1.5">
                              <span className="flex items-center gap-1 text-xs text-gray-400">
                                <Calendar size={11} />
                                Mở: {a.ngayMoDate}
                              </span>
                              <span className={`flex items-center gap-1 text-xs font-medium ${isUrgent ? "text-red-500" : "text-gray-400"}`}>
                                <Clock size={11} />
                                Hạn: {a.hanNopDate}
                              </span>
                            </div>
                          </div>

                          {/* Read/Unread toggle */}
                          <button
                            onClick={e => toggleRead(e, a.id)}
                            className="shrink-0 mt-0.5 p-1 rounded-lg hover:bg-gray-100 transition-colors"
                            title={isRead ? "Đánh dấu chưa đọc" : "Đánh dấu đã đọc"}
                          >
                            {isRead ? (
                              <CheckSquare size={16} className="text-teal-500" />
                            ) : (
                              <Square size={16} className="text-gray-300" />
                            )}
                          </button>
                        </div>
                      );
                    })}
                  </div>

                </div>
              )}
            </div>

            {/* Teacher Route Button (For Testing) */}
            <Link href="/teacher">
              <button className={`bg-blue-500 hover:bg-blue-600 text-white font-semibold px-4 py-2 rounded-lg shadow-md hover:shadow-lg transition-all duration-200 flex items-center gap-2 text-sm whitespace-nowrap ${location === "/teacher" ? "ring-2 ring-blue-300 ring-offset-2 ring-offset-teal-700" : ""}`}>
                <span className="hidden sm:inline">Tôi là giáo viên</span>
              </button>
            </Link>

            {/* Login Button */}
            <Link href="/login">
              <button className={`bg-yellow-500 hover:bg-yellow-600 text-white font-semibold px-5 py-2 rounded-lg shadow-md hover:shadow-lg transition-all duration-200 flex items-center gap-2 text-sm whitespace-nowrap ${location === "/login" ? "ring-2 ring-yellow-300 ring-offset-2 ring-offset-teal-700" : ""}`}>
                <User size={16} className="text-emerald-100" />
                <span className="hidden sm:inline">Login</span>
              </button>
            </Link>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden text-white hover:text-teal-200 ml-1"
              aria-label="Toggle mobile menu"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-teal-800 px-4 py-3 shadow-inner text-sm border-t border-teal-600/50">
            <nav className="flex flex-col space-y-2">
              <Link href="/">
                <button
                  className={`w-full text-left py-2.5 px-3 rounded-lg transition-all duration-300 ${location === "/" ? "bg-white text-teal-700 shadow-lg font-semibold" : "text-teal-100 hover:text-white hover:bg-teal-600/50"}`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Home
                </button>
              </Link>
              <Link href="/about">
                <button
                  className={`w-full text-left py-2.5 px-3 rounded-lg transition-all duration-300 ${location === "/about" ? "bg-white text-teal-700 shadow-lg font-semibold" : "text-teal-100 hover:text-white hover:bg-teal-600/50"}`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  About Us
                </button>
              </Link>
              <div className="space-y-1">
                <div className="px-3 py-1">
                  <span className="text-xs font-medium text-teal-200 uppercase tracking-wider">Virtual Practice</span>
                </div>
                <Link href="/writing-task-1">
                  <button
                    className={`w-full text-left py-2.5 px-6 rounded-lg transition-all duration-300 ${location === "/writing-task-1" ? "bg-white text-teal-700 shadow-lg font-semibold" : "text-teal-100 hover:text-white hover:bg-teal-600/50"}`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Writing Task 1
                  </button>
                </Link>
                <Link href="/writing-practice">
                  <button
                    className={`w-full text-left py-2.5 px-6 rounded-lg transition-all duration-300 ${location === "/writing-practice" ? "bg-white text-teal-700 shadow-lg font-semibold" : "text-teal-100 hover:text-white hover:bg-teal-600/50"}`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Writing Task 2
                  </button>
                </Link>
              </div>
              <Link href="/exam-library">
                <button
                  className={`w-full text-left py-2.5 px-3 rounded-lg transition-all duration-300 ${location === "/exam-library" ? "bg-white text-teal-700 shadow-lg font-semibold" : "text-teal-100 hover:text-white hover:bg-teal-600/50"}`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Exam Library
                </button>
              </Link>
              <Link href="/onboarding">
                <button
                  className={`w-full text-left py-2.5 px-3 rounded-lg transition-all duration-300 ${location === "/onboarding" || location === "/virtual-exam" ? "bg-white text-teal-700 shadow-lg font-semibold" : "text-teal-100 hover:text-white hover:bg-teal-600/50"}`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Virtual Exam
                </button>
              </Link>
              <Link href="/progress-tracking">
                <button
                  className={`w-full text-left py-2.5 px-3 rounded-lg transition-all duration-300 ${location === "/progress-tracking" ? "bg-white text-teal-700 shadow-lg font-semibold" : "text-teal-100 hover:text-white hover:bg-teal-600/50"}`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Progress Tracking
                </button>
              </Link>
              <Link href="/your-assignment">
                <button
                  className={`w-full text-left py-2.5 px-3 rounded-lg transition-all duration-300 ${location === "/your-assignment" ? "bg-white text-teal-700 shadow-lg font-semibold" : "text-teal-100 hover:text-white hover:bg-teal-600/50"}`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Assignment
                </button>
              </Link>
              <Link href="/wordpress-demo">
                <button
                  className={`w-full text-left py-2.5 px-3 rounded-lg transition-all duration-300 ${location === "/wordpress-demo" ? "bg-white text-teal-700 shadow-lg font-semibold" : "text-teal-100 hover:text-white hover:bg-teal-600/50"}`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Blog
                </button>
              </Link>
              <div className="pt-3 mt-2 border-t border-teal-600/50">
                <Link href="/login">
                  <button
                    className={`w-full bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white font-semibold py-2.5 px-3 rounded-lg shadow-md hover:shadow-lg transition-all duration-200 flex items-center gap-2 ${location === "/login" ? "ring-2 ring-emerald-300" : ""}`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <User size={16} className="text-emerald-100" />
                    Login
                  </button>
                </Link>
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
