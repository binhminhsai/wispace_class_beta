import { GraduationCap, LayoutDashboard, Plus, Edit2, Trash2, LogOut, Info, Folder, Calendar, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link, useLocation } from "wouter";
import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { format, addMonths } from "date-fns";

interface ClassItem {
  id: string;
  level: string;
  target: string;
  name: string;
  description: string;
  students: number;
  sessions: number | string;
  startDate: string;
  endDate: string;
}

const INITIAL_CLASSES: ClassItem[] = [
  {
    id: "1",
    level: "6.0",
    target: "7.0",
    name: "IELTS 6.0 - Sáng T2-T4-T6",
    description: "Lớp học IELTS mục tiêu 6.0, lịch học sáng thứ 2, 4, 6 hàng tuần với giáo trình chuyên sâu về Writing.",
    students: 1,
    sessions: 0,
    startDate: "2024-02-12",
    endDate: "2024-05-12"
  }
];

export default function TeacherSpace() {
  const [classes, setClasses] = useState<ClassItem[]>(INITIAL_CLASSES);
  const [isClassDialogOpen, setIsClassDialogOpen] = useState(false);
  const [isDeleteConfirmOpen, setIsDeleteConfirmOpen] = useState(false);
  const [classToDelete, setClassToDelete] = useState<string | null>(null);
  const [editingClass, setEditingClass] = useState<ClassItem | null>(null);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [location, setLocation] = useLocation();
  const [newClass, setNewClass] = useState({
    name: "",
    level: "5.0",
    target: "6.0",
    description: "",
    startDate: format(new Date(), "yyyy-MM-dd"),
    endDate: format(addMonths(new Date(), 3), "yyyy-MM-dd"),
    sessions: ""
  });

  const [levelError, setLevelError] = useState("");
  const [nameError, setNameError] = useState("");
  const [sessionError, setSessionError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  const isFormValid = newClass.name.trim() !== "" && 
                    newClass.level !== "" && 
                    newClass.target !== "" && 
                    !levelError && 
                    !nameError && 
                    !sessionError;

  const wordCount = newClass.description.trim() ? newClass.description.trim().split(/\s+/).length : 0;
  const isDescriptionValid = wordCount <= 100;
  
  const nameWordCount = newClass.name.trim() ? newClass.name.trim().split(/\s+/).length : 0;
  const isNameLengthValid = nameWordCount <= 30;

  useEffect(() => {
    if (!editingClass) {
      const start = new Date(newClass.startDate);
      if (!isNaN(start.getTime())) {
        const end = addMonths(start, 3);
        setNewClass(prev => ({ ...prev, endDate: format(end, "yyyy-MM-dd") }));
      }
    }
  }, [newClass.startDate, editingClass]);

  const validateBands = (level: string, target: string) => {
    const l = parseFloat(level);
    const t = parseFloat(target.replace("+", ""));
    if (t <= l) {
      setLevelError("Điểm mục tiêu không thể nhỏ hơn hoặc bằng trình độ hiện tại của lớp");
    } else {
      setLevelError("");
    }
  };

  const validateName = (name: string) => {
    const words = name.trim() ? name.trim().split(/\s+/).length : 0;
    if (words > 30) {
      setNameError("Tên lớp không được vượt quá 30 từ");
      return;
    }
    
    const exists = classes.some(c => c.name.toLowerCase() === name.trim().toLowerCase() && c.id !== editingClass?.id);
    if (exists) {
      setNameError("Tên lớp đã tồn tại");
    } else {
      setNameError("");
    }
  };

  const validateSessions = (val: string) => {
    if (val === "") {
      setSessionError("");
      return;
    }
    const num = parseInt(val);
    if (isNaN(num) || num < 0) {
      setSessionError("Số buổi không được là số âm");
    } else {
      setSessionError("");
    }
  };

  const filteredClasses = classes.filter(cls => 
    cls.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleCreateClass = () => {
    if (!isFormValid || !isDescriptionValid || !isNameLengthValid) return;
    
    const sessionsValue = newClass.sessions === "" ? "Chưa thiết lập số buổi" : parseInt(newClass.sessions);

    if (editingClass) {
      setClasses(prev => prev.map(c => {
        if (c.id === editingClass.id) {
          return {
            ...c,
            name: newClass.name,
            level: newClass.level,
            target: newClass.target,
            description: newClass.description,
            startDate: newClass.startDate,
            endDate: newClass.endDate,
            sessions: sessionsValue
          };
        }
        return c;
      }));
    } else {
      const createdClass: ClassItem = {
        id: Math.random().toString(36).substr(2, 9),
        name: newClass.name,
        level: newClass.level,
        target: newClass.target,
        description: newClass.description || `Lớp học IELTS mục tiêu ${newClass.target}, giáo trình chuyên sâu về Writing.`,
        students: 0,
        sessions: sessionsValue,
        startDate: newClass.startDate,
        endDate: newClass.endDate
      };
      setClasses(prev => [createdClass, ...prev]);
    }

    setIsClassDialogOpen(false);
    setEditingClass(null);
    setNewClass({ 
      name: "", 
      level: "5.0", 
      target: "6.0", 
      description: "", 
      startDate: format(new Date(), "yyyy-MM-dd"), 
      endDate: format(addMonths(new Date(), 3), "yyyy-MM-dd"),
      sessions: ""
    });
    setNameError("");
    setLevelError("");
    setSessionError("");
  };

  const openEditDialog = (cls: ClassItem) => {
    setEditingClass(cls);
    setNewClass({
      name: cls.name,
      level: cls.level,
      target: cls.target,
      description: cls.description,
      startDate: cls.startDate,
      endDate: cls.endDate,
      sessions: typeof cls.sessions === 'number' ? cls.sessions.toString() : ""
    });
    setIsClassDialogOpen(true);
  };

  const confirmDelete = (id: string) => {
    setClassToDelete(id);
    setIsDeleteConfirmOpen(true);
  };

  const handleDelete = () => {
    if (classToDelete) {
      setClasses(prev => prev.filter(c => c.id !== classToDelete));
      setIsDeleteConfirmOpen(false);
      setClassToDelete(null);
    }
  };

  return (
    <div className="flex min-h-screen bg-[#f8fafc]">
      <TooltipProvider delayDuration={200}>
      {/* Sidebar */}
      <aside className={`${isSidebarCollapsed ? 'w-20' : 'w-64'} bg-white border-r border-gray-100 flex flex-col transition-all duration-300 ease-in-out`}>
        <div className={`p-6 flex items-center ${isSidebarCollapsed ? 'justify-center' : 'justify-between'} mb-4`}>
          <div className="flex items-center gap-2">
            <div className="bg-[#1fb2aa] p-1.5 rounded-lg text-white shrink-0">
              <GraduationCap className="h-6 w-6" />
            </div>
            {!isSidebarCollapsed && (
              <div className="overflow-hidden whitespace-nowrap">
                <h1 className="font-bold text-gray-900 leading-tight">Wispace</h1>
                <p className="text-[10px] text-gray-500 font-medium uppercase tracking-wider">Giáo viên</p>
              </div>
            )}
          </div>
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
            className="h-8 w-8 text-gray-400 hover:text-[#1fb2aa]"
          >
            <LayoutDashboard className={`h-4 w-4 transition-transform duration-300 ${isSidebarCollapsed ? 'rotate-180' : ''}`} />
          </Button>
        </div>

        <nav className="flex-1 px-4 space-y-1 overflow-hidden">
          {!isSidebarCollapsed && <div className="text-[10px] font-bold text-gray-400 px-3 mb-2 tracking-widest uppercase whitespace-nowrap">Quản lý</div>}
          
          <NavItem icon={<GraduationCap className="h-4 w-4" />} label="Lớp của bạn" active={location === "/teacher"} collapsed={isSidebarCollapsed} onClick={() => setLocation("/teacher")} />
          <NavItem icon={<Folder className="h-4 w-4" />} label="Trung tâm chấm bài" collapsed={isSidebarCollapsed} active={location === "/feedback-improve"} onClick={() => setLocation("/feedback-improve")} />
        </nav>

        <div className="p-4 border-t border-gray-50">
          <div className={`flex items-center gap-3 ${isSidebarCollapsed ? 'justify-center' : 'p-3'} mb-3`}>
            <div className="h-10 w-10 rounded-full bg-[#1fb2aa] flex items-center justify-center text-white font-bold shrink-0">
              NT
            </div>
            {!isSidebarCollapsed && (
              <div className="overflow-hidden">
                <p className="text-sm font-bold text-gray-900 truncate">Nguyễn Thị Hoa</p>
                <p className="text-[11px] text-gray-500 truncate">teacher@wispace.com</p>
              </div>
            )}
          </div>
          <Button variant="outline" className={`w-full flex items-center gap-2 text-gray-600 border-gray-100 h-10 font-bold text-xs ${isSidebarCollapsed ? 'px-0 justify-center' : ''}`}>
            <LogOut className="h-4 w-4" />
            {!isSidebarCollapsed && "Đăng xuất"}
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-10 overflow-y-auto">
        <div className="flex flex-col gap-6 mb-10">
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Lớp học</h2>
              <p className="text-gray-500 font-medium">Quản lý các lớp học IELTS của bạn</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4 w-full max-w-6xl mx-auto">
            <div className="relative flex-1">
              <Input 
                placeholder="Tìm kiếm lớp học..."
                className="h-12 pl-11 bg-white border-gray-200 rounded-xl focus-visible:ring-1 focus-visible:ring-[#1fb2aa] font-medium w-full"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                <Search className="h-5 w-5" />
              </div>
            </div>
            <Button 
              onClick={() => {
                setEditingClass(null);
                setNewClass({ 
                  name: "", 
                  level: "5.0", 
                  target: "6.0", 
                  description: "", 
                  startDate: format(new Date(), "yyyy-MM-dd"), 
                  endDate: format(addMonths(new Date(), 3), "yyyy-MM-dd"),
                  sessions: ""
                });
                setIsClassDialogOpen(true);
              }}
              className="bg-[#1fb2aa] hover:bg-[#1fb2aa]/90 text-white rounded-xl h-12 px-8 font-bold flex items-center gap-2 shadow-sm whitespace-nowrap"
            >
              <Plus className="h-5 w-5" />
              Tạo lớp mới
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-fr max-w-6xl mx-auto">
          {filteredClasses.map((cls) => (
            <div key={cls.id} className="block">
              <Card className="group relative border-[#1fb2aa] border shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 rounded-2xl bg-white h-full flex flex-col overflow-visible">
                <CardContent className="p-6 flex flex-col h-full overflow-visible">
                  <div className="flex items-start mb-4 px-1">
                    <div className="flex gap-1.5">
                      <div className="bg-[#fff7e6] border border-[#f5d08a] px-2 py-0.5 rounded-full inline-flex items-center gap-1.5 text-sm font-semibold">
                        <span className="text-[12px] font-bold text-[#b45309] tracking-wider">Trình độ</span>
                        <span className="font-bold text-[#92400e]">{cls.level}</span>
                      </div>
                      <div className="bg-[#f3e8ff] border border-[#d8b4fe] px-2 py-0.5 rounded-full inline-flex items-center gap-1.5 text-sm font-semibold">
                        <span className="text-[12px] font-bold text-[#6d28d9] tracking-wider">Mục tiêu</span>
                        <span className="font-bold text-[#5b21b6]">{cls.target}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex gap-2 items-center mb-4 text-xs font-medium text-gray-500 bg-gray-50 w-fit px-3 py-1 rounded-full border border-gray-200">
                    <Calendar className="h-3 w-3" />
                    <span>{format(new Date(cls.startDate), "dd/MM/yyyy")} – {format(new Date(cls.endDate), "dd/MM/yyyy")}</span>
                  </div>

                  <Link href="/class-progress">
                    <Tooltip delayDuration={0}>
                      <TooltipTrigger asChild>
                        <h3 className="text-xl font-extrabold text-[#0f172a] mb-4 group-hover:text-[#1fb2aa] transition-colors cursor-pointer leading-tight line-clamp-3 min-h-[2rem]">{cls.name}</h3>
                      </TooltipTrigger>
                      <TooltipContent 
                        side="top"
                        className="max-w-[400px] w-full bg-gray-900 text-white border-none p-4 rounded-xl text-[15px] leading-relaxed shadow-2xl z-[9999] animate-in fade-in duration-200"
                      >
                        Tên: {cls.name}
                      </TooltipContent>
                    </Tooltip>
                  </Link>

                  <Tooltip delayDuration={0}>
                    <TooltipTrigger asChild>
                      <p className="text-[15px] text-[#64748b] leading-relaxed mb-6 line-clamp-3 font-medium flex-grow cursor-default overflow-hidden">
                        {cls.description}
                      </p>
                    </TooltipTrigger>
                    <TooltipContent 
                      side="top"
                      className="max-w-[400px] w-full bg-gray-900 text-white border-none p-4 rounded-xl text-[15px] leading-relaxed shadow-2xl z-[9999] animate-in fade-in duration-200"
                    >
                      Mô tả: {cls.description}
                    </TooltipContent>
                  </Tooltip>

                  <div className="flex flex-col gap-3 mb-6 mt-auto">
                    <div className="flex items-center gap-1.5 text-[#94a3b8]">
                      <Plus className="h-5 w-5" />
                      <span className="text-[13px] font-bold text-[#475569] line-clamp-1">{cls.students} học viên</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-[#94a3b8]">
                      <Calendar className="h-5 w-5" />
                      <span className="text-[13px] font-bold text-[#475569] line-clamp-2">
                        {typeof cls.sessions === 'number' ? `${cls.sessions} buổi` : (
                          <span className="flex items-center gap-2">
                            {cls.sessions === "Chưa thiết lập số buổi" ? (
                              <span className="text-gray-400 font-medium italic">{cls.sessions}</span>
                            ) : (
                              <>
                                <Info className="h-4 w-4 text-[#1fb2aa]" />
                                {cls.sessions}
                              </>
                            )}
                          </span>
                        )}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 border-t border-gray-50 pt-6 mt-auto">
                    <Button 
                      onClick={(e) => {
                        e.preventDefault();
                        openEditDialog(cls);
                      }}
                      variant="outline" 
                      className="flex-1 h-11 flex items-center justify-center gap-2 text-[#475569] hover:text-[#1fb2aa] hover:bg-[#f0f9f9] rounded-xl border border-gray-300 text-sm font-bold transition-all shadow-sm px-4"
                    >
                      <Edit2 className="h-4 w-4" />
                      Sửa
                    </Button>
                    <Button 
                      onClick={(e) => {
                        e.preventDefault();
                        confirmDelete(cls.id);
                      }}
                      variant="outline" 
                      className="h-11 w-11 p-0 text-red-600 hover:text-red-600 hover:bg-red-50 rounded-xl border border-gray-200 hover:border-red-300 transition-all shadow-sm"
                    >
                      <Trash2 className="h-8 w-8" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          ))}

          {/* Add New Class Card */}
          <div 
            onClick={() => {
              setEditingClass(null);
              setNewClass({ 
                name: "", 
                level: "5.0", 
                target: "6.0", 
                description: "", 
                startDate: format(new Date(), "yyyy-MM-dd"), 
                endDate: format(addMonths(new Date(), 3), "yyyy-MM-dd"),
                sessions: ""
              });
              setIsClassDialogOpen(true);
            }}
            className="group border-2 border-dashed border-gray-300 rounded-2xl flex flex-col items-center justify-center p-10 hover:border-[#1fb2aa]/50 hover:bg-[#f0f9f9]/30 transition-all duration-300 cursor-pointer h-full min-h-[450px]"
          >
            <div className="h-14 w-14 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 mb-4 group-hover:bg-[#f0f9f9] group-hover:text-[#1fb2aa] transition-all duration-300">
              <Plus className="h-7 w-7" />
            </div>
            <span className="text-sm font-bold text-gray-400 uppercase tracking-widest group-hover:text-[#1fb2aa] transition-colors duration-300">Tạo lớp mới</span>
          </div>
        </div>
      </main>

      {/* Create/Edit Class Dialog */}
      <Dialog open={isClassDialogOpen} onOpenChange={setIsClassDialogOpen}>
        <DialogContent className="sm:max-w-[540px] p-6 rounded-2xl border-none shadow-2xl">
          <DialogHeader className="mb-4">
            <div className="flex items-center justify-between">
              <div>
                <DialogTitle className="text-xl font-bold text-gray-900">
                  {editingClass ? "Cập nhật lớp học" : "Tạo lớp học mới"}
                </DialogTitle>
              </div>
            </div>
          </DialogHeader>

          <div className="space-y-5 overflow-y-auto max-h-[70vh] pr-2 custom-scrollbar">
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-900">Tên lớp học <span className="text-red-500">*</span></label>
              <Input 
                placeholder="VD: Lớp IELTS Sáng T2-T4-T6"
                className={`h-11 bg-white border-gray-200 rounded-xl px-4 focus-visible:ring-1 focus-visible:ring-[#1fb2aa] placeholder:text-gray-400 ${nameError ? 'border-red-500' : ''}`}
                value={newClass.name}
                onChange={(e) => {
                  setNewClass(prev => ({ ...prev, name: e.target.value }));
                  validateName(e.target.value);
                }}
              />
              {nameError && <p className="text-xs font-bold text-red-500 mt-1">{nameError}</p>}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-900">Trình độ hiện tại <span className="text-red-500">*</span></label>
                <Select 
                  value={newClass.level} 
                  onValueChange={(val) => {
                    setNewClass(prev => ({ ...prev, level: val }));
                    validateBands(val, newClass.target);
                  }}
                >
                  <SelectTrigger className="h-11 bg-white border-gray-200 rounded-xl px-4 focus:ring-[#1fb2aa]">
                    <SelectValue>
                      {newClass.level || "5.0"}
                    </SelectValue>
                  </SelectTrigger>
                  <SelectContent className="rounded-xl border-gray-100 shadow-xl z-[9999]">
                    <SelectItem value="5.0">5.0</SelectItem>
                    <SelectItem value="5.5">5.5</SelectItem>
                    <SelectItem value="6.0">6.0</SelectItem>
                    <SelectItem value="6.5">6.5</SelectItem>
                    <SelectItem value="7.0">7.0</SelectItem>
                    <SelectItem value="7.5+">7.5+</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-900">Mục tiêu <span className="text-red-500">*</span></label>
                <Select 
                  value={newClass.target} 
                  onValueChange={(val) => {
                    setNewClass(prev => ({ ...prev, target: val }));
                    validateBands(newClass.level, val);
                  }}
                >
                  <SelectTrigger className="h-11 bg-white border-gray-200 rounded-xl px-4 focus:ring-[#1fb2aa]">
                    <SelectValue>
                      {newClass.target || "6.0"}
                    </SelectValue>
                  </SelectTrigger>
                  <SelectContent className="rounded-xl border-gray-100 shadow-xl z-[9999]">
                    <SelectItem value="5.0">5.0</SelectItem>
                    <SelectItem value="5.5">5.5</SelectItem>
                    <SelectItem value="6.0">6.0</SelectItem>
                    <SelectItem value="6.5">6.5</SelectItem>
                    <SelectItem value="7.0">7.0</SelectItem>
                    <SelectItem value="7.5+">7.5+</SelectItem>
                    <SelectItem value="8.0+">8.0+</SelectItem>
                    <SelectItem value="8.5+">8.5+</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {levelError && (
              <p className="text-xs font-bold text-red-500 mt-1">{levelError}</p>
            )}

            <div className="grid grid-cols-3 gap-4 items-end">
              <div className="space-y-1.5">
                <label className="text-sm font-bold text-gray-900 tracking-wider">Ngày bắt đầu</label>
                <Input 
                  type="date"
                  className="h-10 bg-white border-gray-200 rounded-lg px-3 text-sm focus-visible:ring-1 focus-visible:ring-[#1fb2aa]"
                  value={newClass.startDate}
                  onChange={(e) => setNewClass(prev => ({ ...prev, startDate: e.target.value }))}
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-bold text-gray-900 tracking-wider">Ngày kết thúc</label>
                <Input 
                  type="date"
                  className="h-10 bg-white border-gray-200 rounded-lg px-3 text-sm focus-visible:ring-1 focus-visible:ring-[#1fb2aa]"
                  value={newClass.endDate}
                  onChange={(e) => setNewClass(prev => ({ ...prev, endDate: e.target.value }))}
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-bold text-gray-900 tracking-wider">Số buổi</label>
                <Input 
                  type="number"
                  min="0"
                  placeholder="VD: 24"
                  className={`h-10 bg-white border-gray-200 rounded-lg px-3 text-sm focus-visible:ring-1 focus-visible:ring-[#1fb2aa] ${sessionError ? 'border-red-500' : ''}`}
                  value={newClass.sessions}
                  onKeyDown={(e) => {
                    if (e.key === '-' || e.key === 'e') e.preventDefault();
                  }}
                  onChange={(e) => {
                    const val = e.target.value;
                    if (val !== "" && parseInt(val) < 0) return;
                    setNewClass(prev => ({ ...prev, sessions: val }));
                    validateSessions(val);
                  }}
                />
              </div>
            </div>
            {sessionError && <p className="text-xs font-bold text-red-500 mt-1">{sessionError}</p>}

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-sm font-bold text-gray-900">Mô tả lớp học</label>
                <span className={`text-[11px] font-bold ${isDescriptionValid ? 'text-gray-400' : 'text-red-500'}`}>
                  {wordCount}/100 từ
                </span>
              </div>
              <Textarea 
                placeholder="Nhập mô tả chi tiết về lớp học..."
                className={`min-h-[100px] bg-white border-gray-200 rounded-xl p-4 focus-visible:ring-1 focus-visible:ring-[#1fb2aa] resize-none ${!isDescriptionValid ? 'border-red-500' : ''}`}
                value={newClass.description}
                onChange={(e) => setNewClass(prev => ({ ...prev, description: e.target.value }))}
              />
            </div>
          </div>

          <DialogFooter className="mt-6 pt-6 border-t border-gray-50 flex gap-3">
            <Button 
              variant="outline" 
              onClick={() => setIsClassDialogOpen(false)}
              className="flex-1 h-12 rounded-xl border-gray-300 font-bold text-gray-500 hover:bg-gray-50"
            >
              Hủy bỏ
            </Button>
            <Button 
              onClick={handleCreateClass}
              disabled={!isFormValid || !isDescriptionValid || !isNameLengthValid}
              className="flex-1 h-12 rounded-xl bg-[#1fb2aa] hover:bg-[#1fb2aa]/90 text-white font-bold shadow-lg shadow-[#1fb2aa]/20"
            >
              {editingClass ? "Cập nhật" : "Tạo lớp học"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={isDeleteConfirmOpen} onOpenChange={setIsDeleteConfirmOpen}>
        <DialogContent className="sm:max-w-[400px] rounded-2xl border-none shadow-2xl p-0 overflow-hidden">
          <div className="p-8 text-center">
            <div className="h-16 w-16 rounded-full bg-red-50 flex items-center justify-center mx-auto mb-4">
              <Trash2 className="h-8 w-8 text-red-500" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Xóa lớp học?</h3>
            <p className="text-gray-500">Hành động này không thể hoàn tác. Bạn có chắc chắn muốn xóa lớp học này?</p>
          </div>
          <div className="bg-gray-50 p-4 flex gap-3">
            <Button 
              variant="ghost" 
              onClick={() => setIsDeleteConfirmOpen(false)}
              className="flex-1 font-bold text-gray-900 border border-gray-300 rounded-xl px-4 py-3 transition-all duration-200 hover:border-gray-300 hover:bg-gray-100"
            >
              Hủy
            </Button>
            <Button 
              onClick={handleDelete}
              className="flex-1 bg-red-500 hover:bg-red-600 text-white font-bold rounded-xl"
            >
              Xóa
            </Button>
          </div>
        </DialogContent>
      </Dialog>
      </TooltipProvider>
    </div>
  );
}

function NavItem({ 
  icon, 
  label, 
  active = false, 
  collapsed = false,
  onClick
}: { 
  icon: React.ReactNode; 
  label: string; 
  active?: boolean;
  collapsed?: boolean;
  onClick?: () => void;
}) {
  return (
    <div 
      onClick={onClick}
      className={`
        flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 cursor-pointer group
        ${active 
          ? 'bg-[#1fb2aa]/10 text-[#1fb2aa]' 
          : 'text-gray-500 hover:bg-gray-50 hover:text-[#1fb2aa]'
        }
        ${collapsed ? 'justify-center' : ''}
      `}
    >
      <div className={`shrink-0 transition-transform duration-200 ${!active ? 'group-hover:scale-110' : ''}`}>
        {icon}
      </div>
      {!collapsed && <span className="text-sm font-bold tracking-tight whitespace-nowrap">{label}</span>}
      {!collapsed && active && (
        <div className="ml-auto w-1.5 h-1.5 rounded-full bg-[#1fb2aa]" />
      )}
    </div>
  );
}
