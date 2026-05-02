import { Search, Plus, ChevronLeft, ChevronRight, X, Target, FileText, Calendar as CalendarIcon, TrendingUp, BarChart3, ChevronDown, Trophy, Settings, Upload, ImagePlus, Info } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import { Link, useLocation } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import CreateRoadmapModal from "@/components/create-roadmap-modal";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title as ChartTitle,
  Tooltip as ChartTooltip,
  Legend,
  Filler,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ChartTitle,
  ChartTooltip,
  Legend,
  Filler
);

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: false,
    },
    tooltip: {
      enabled: true,
      backgroundColor: '#fff',
      titleColor: '#000',
      bodyColor: '#000',
      borderColor: '#374151',
      borderWidth: 1,
      padding: 12,
      cornerRadius: 8,
      displayColors: false,
      callbacks: {
        title: (context: any) => `Tuần: ${context[0].label}`,
        label: (context: any) => [
          `Điểm trung bình: ${context.raw}`,
          `Số bài viết: 2`
        ],
      },
    }
  },
  scales: {
    x: {
      grid: {
        display: false,
      },
      ticks: {
        font: {
          size: 10,
          weight: 'bold' as const,
        },
        color: '#9ca3af',
      }
    },
    y: {
      min: 5.0,
      max: 8.0,
      ticks: {
        stepSize: 0.5,
        font: {
          size: 10,
          weight: 'bold' as const,
        },
        color: '#9ca3af',
        callback: (value: any) => value.toFixed(1),
      },
      grid: {
        color: '#f3f4f6',
      }
    }
  }
};

const getChartData = (data: number[]) => ({
  labels: ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7'],
  datasets: [
    {
      data,
      borderColor: '#1fb2aa',
      backgroundColor: 'rgba(31, 178, 170, 0.1)',
      fill: true,
      tension: 0.4,
      pointRadius: 4,
      pointBackgroundColor: '#1fb2aa',
      pointBorderColor: '#fff',
      pointBorderWidth: 2,
    }
  ]
});

const ChartCard = ({ 
  title, 
  tabs, 
  activeMainTab, 
  setActiveMainTab,
  headerExtra,
  data,
}: { 
  title: string, 
  tabs: string[],
  activeMainTab: string,
  setActiveMainTab: (t: string) => void,
  headerExtra?: React.ReactNode;
  data: number[];
}) => (
  <Card className="rounded-2xl border-gray-300 shadow-sm overflow-hidden h-full">
    <CardContent className="p-6">
      <div className="flex items-center justify-between mb-8">
        <h2 className="font-bold text-gray-900">{title}</h2>
        {headerExtra}
      </div>

      <div className="bg-gray-100 border border-gray-700 rounded-lg p-0.5 flex mb-6 h-9 items-center">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveMainTab(tab)}
            className={`flex-1 text-xs leading-none h-7 font-bold rounded-md transition-all ${
              tab === activeMainTab ? 'bg-[#1fb2aa] text-white shadow-sm' : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="h-[200px] w-full">
        <Line options={chartOptions} data={getChartData(data)} />
      </div>
    </CardContent>
  </Card>
);

interface Student {
  id: string;
  name: string;
  email: string;
  overallScore: number;
  totalEssays: number;
  hasNewSubmissions: boolean;
}

const initialStudents: Student[] = [
  { id: "1", name: "Sophia Chen", email: "sophia.chen@email.com", overallScore: 6.5, totalEssays: 3, hasNewSubmissions: true },
  { id: "2", name: "Ethan Lee", email: "ethan.lee@email.com", overallScore: 7.2, totalEssays: 5, hasNewSubmissions: false },
  { id: "3", name: "Olivia Kim", email: "olivia.kim@email.com", overallScore: 8.1, totalEssays: 4, hasNewSubmissions: true },
  { id: "4", name: "Noah Park", email: "noah.park@email.com", overallScore: 7.8, totalEssays: 6, hasNewSubmissions: false },
  { id: "5", name: "Ava Rodriguez", email: "ava.rodriguez@email.com", overallScore: 6.9, totalEssays: 2, hasNewSubmissions: false },
  { id: "6", name: "Liam Garcia", email: "liam.garcia@email.com", overallScore: 7.5, totalEssays: 7, hasNewSubmissions: false },
  { id: "7", name: "Isabella Martinez", email: "isabella.martinez@email.com", overallScore: 8.3, totalEssays: 3, hasNewSubmissions: false },
  { id: "8", name: "Jackson Hernandez", email: "jackson.hernandez@email.com", overallScore: 7.1, totalEssays: 4, hasNewSubmissions: false },
  { id: "9", name: "Mia Lopez", email: "mia.lopez@email.com", overallScore: 6.7, totalEssays: 5, hasNewSubmissions: false },
  { id: "10", name: "Aiden Gonzalez", email: "aiden.gonzalez@email.com", overallScore: 7.9, totalEssays: 6, hasNewSubmissions: false },
];

const EMAIL_SUGGESTIONS = [
  "wispace@gmail.com",
  "academicadmin@gmail.com"
];

function InfoTooltip({ text }: { text: string }) {
  const [show, setShow] = useState(false);
  const [pos, setPos] = useState({ top: 0, left: 0 });
  const ref = useRef<HTMLButtonElement>(null);
  const handleMouseEnter = () => {
    if (ref.current) {
      const rect = ref.current.getBoundingClientRect();
      const rawLeft = rect.left + rect.width / 2;
      const tooltipWidth = 280;
      const adjustedLeft = Math.max(tooltipWidth / 2 + 8, Math.min(rawLeft, window.innerWidth - tooltipWidth / 2 - 8));
      setPos({ top: rect.top - 10, left: adjustedLeft });
    }
    setShow(true);
  };
  return (
    <>
      <button ref={ref} type="button" className="text-gray-400 hover:text-gray-500 shrink-0 focus:outline-none" onMouseEnter={handleMouseEnter} onMouseLeave={() => setShow(false)} tabIndex={-1}>
        <Info className="h-3.5 w-3.5" />
      </button>
      {show && createPortal(
        <div className="fixed z-[9999] max-w-[280px] text-xs text-white bg-gray-800 rounded-xl px-3 py-2.5 leading-relaxed pointer-events-none shadow-xl" style={{ top: pos.top, left: pos.left, transform: 'translate(-50%, -100%)' }}>
          {text}
          <div className="absolute left-1/2 -translate-x-1/2 top-full" style={{ width: 0, height: 0, borderLeft: '6px solid transparent', borderRight: '6px solid transparent', borderTop: '6px solid #1f2937' }} />
        </div>,
        document.body
      )}
    </>
  );
}

export default function ClassProgress() {
  const [students, setStudents] = useState<Student[]>(initialStudents);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterNew, setFilterNew] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [emailInput, setEmailInput] = useState("");
  const [selectedEmails, setSelectedEmails] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [, setLocation] = useLocation();

  // Settings for Target Score
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [targetScore, setTargetScore] = useState(8.0);
  const [startDate, setStartDate] = useState("2026-01-01");
  const [endDate, setEndDate] = useState("2026-04-01");
  const [tempSettings, setTempSettings] = useState({ score: 8.0, start: "2026-01-01", end: "2026-04-01" });

  const handleOpenSettings = () => {
    setTempSettings({ score: targetScore, start: startDate, end: endDate });
    setIsSettingsOpen(true);
  };

  const handleSaveSettings = () => {
    setTargetScore(tempSettings.score);
    setStartDate(tempSettings.start);
    setEndDate(tempSettings.end);
    setIsSettingsOpen(false);
  };

  // State for Chart 1
  const [chart1TimeTab, setChart1TimeTab] = useState('Tất cả');
  const [chart1MainTab, setChart1MainTab] = useState('Task 1');
  const [chart1From, setChart1From] = useState("01/01/2026");
  const [chart1To, setChart1To] = useState("04/01/2026");

  // State for Chart 2
  const [chart2TimeTab, setChart2TimeTab] = useState('Theo tuần');
  const [chart2Task, setChart2Task] = useState('Task 1');
  const [chart2MainTab, setChart2MainTab] = useState('TA');

  useEffect(() => {
    if (chart2Task === 'Task 2' && chart2MainTab === 'TA') {
      setChart2MainTab('TR');
    } else if (chart2Task === 'Task 1' && chart2MainTab === 'TR') {
      setChart2MainTab('TA');
    }
  }, [chart2Task]);

  const chart2Tabs = chart2Task === 'Task 1' ? ['TA', 'LR', 'CC', 'GRA'] : ['TR', 'LR', 'CC', 'GRA'];

  const criterionDatasets: Record<string, number[]> = {
    'TA': [5.8, 5.9, 6.3, 6.7, 7.1, 7.0, 7.2],
    'TR': [5.8, 5.9, 6.3, 6.7, 7.1, 7.0, 7.2],
    'LR': [6.0, 6.1, 6.4, 6.8, 7.0, 6.9, 7.1],
    'CC': [5.7, 5.8, 6.2, 6.6, 6.9, 6.8, 7.0],
    'GRA': [5.9, 6.0, 6.3, 6.7, 7.0, 6.9, 7.2],
  };

  const overallDatasets: Record<string, number[]> = {
    'Task 1': [5.8, 6.2, 6.5, 6.8, 7.2, 7.1, 7.4],
    'Task 2': [5.5, 5.8, 6.1, 6.4, 6.9, 7.0, 7.2],
    'Virtual Exam': [5.2, 5.6, 6.0, 6.3, 6.7, 6.8, 7.0],
  };

  const filteredStudents = students.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         student.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterNew ? student.hasNewSubmissions : true;
    return matchesSearch && matchesFilter;
  });

  const handleAddStudents = () => {
    const newStudents: Student[] = selectedEmails.map(email => ({
      id: Math.random().toString(36).substr(2, 9),
      name: email.split('@')[0],
      email: email,
      overallScore: 0,
      totalEssays: 0,
      hasNewSubmissions: false
    }));

    setStudents(prev => [...newStudents, ...prev]);
    setIsModalOpen(false);
    setSelectedEmails([]);
    setEmailInput("");
  };

  const toggleEmail = (email: string) => {
    if (selectedEmails.includes(email)) {
      setSelectedEmails(prev => prev.filter(e => e !== email));
    } else {
      setSelectedEmails(prev => [...prev, email]);
      setEmailInput("");
      setShowSuggestions(false);
    }
  };

  const handleSuggestionClick = (e: React.MouseEvent, email: string) => {
    e.preventDefault();
    e.stopPropagation();
    toggleEmail(email);
  };

  const filteredSuggestions = EMAIL_SUGGESTIONS.filter(s => 
    s.toLowerCase().includes(emailInput.toLowerCase()) && !selectedEmails.includes(s)
  );

  // ---- Tạo bài tập modal state ----
  const today = new Date();
  const todayStr = today.toISOString().slice(0, 10);
  const sevenDaysLater = new Date(today);
  sevenDaysLater.setDate(sevenDaysLater.getDate() + 7);
  const sevenDaysLaterStr = sevenDaysLater.toISOString().slice(0, 10);

  const [isCreateTaskOpen, setIsCreateTaskOpen] = useState(false);
  const [isCreateRoadmapOpen, setIsCreateRoadmapOpen] = useState(false);
  const [hasClassRoadmap, setHasClassRoadmap] = useState(false);

  useEffect(() => {
    const check = () => {
      try {
        const raw = sessionStorage.getItem("roadmapCreated:class");
        if (raw) {
          const data = JSON.parse(raw);
          setHasClassRoadmap(data?.scope === "lop");
        } else {
          setHasClassRoadmap(false);
        }
      } catch {
        setHasClassRoadmap(false);
      }
    };
    check();
    window.addEventListener("focus", check);
    return () => window.removeEventListener("focus", check);
  }, []);
  const [taskLoaiBai, setTaskLoaiBai] = useState<'Task 1' | 'Task 2' | 'Full Exam'>('Task 1');
  const [taskHinhThuc, setTaskHinhThuc] = useState<'Bài tập' | 'Bài thi'>('Bài tập');
  const [taskTab, setTaskTab] = useState<'tu-tao-de' | 'de-ngau-nhien'>('tu-tao-de');
  const [taskTenBaiTap, setTaskTenBaiTap] = useState('');
  const [taskDeBai, setTaskDeBai] = useState('');
  const [taskDeBaiTask2, setTaskDeBaiTask2] = useState('');
  const [taskLuuY, setTaskLuuY] = useState('');
  const [taskNgayMo, setTaskNgayMo] = useState(todayStr);
  const [taskGioMo, setTaskGioMo] = useState('20:00');
  const [taskHanNop, setTaskHanNop] = useState(sevenDaysLaterStr);
  const [taskGioHanNop, setTaskGioHanNop] = useState('23:00');
  const [taskDateError, setTaskDateError] = useState(false);
  const [taskChoPhepNopMuon, setTaskChoPhepNopMuon] = useState(false);
  const [taskChoXemHuongDan, setTaskChoXemHuongDan] = useState(false);
  const [taskChoXemTruocDe, setTaskChoXemTruocDe] = useState(false);
  const [taskSelectedClasses, setTaskSelectedClasses] = useState<string[]>([]);
  const [taskClassDropdownOpen, setTaskClassDropdownOpen] = useState(false);
  const [taskLoaiBaiDropdownOpen, setTaskLoaiBaiDropdownOpen] = useState(false);
  const [taskHinhThucDropdownOpen, setTaskHinhThucDropdownOpen] = useState(false);
  const [taskThoiGianDropdownOpen, setTaskThoiGianDropdownOpen] = useState(false);
  const [taskImageFile, setTaskImageFile] = useState<File | null>(null);
  const [taskSelectedQuestionTypes, setTaskSelectedQuestionTypes] = useState<string[]>([]);
  const taskImageRef = useRef<HTMLInputElement>(null);

  const getDefaultDuration = (loaiBai: string) => {
    if (loaiBai === 'Task 1') return '20 phút';
    if (loaiBai === 'Task 2') return '40 phút';
    return '60 phút';
  };
  const [taskThoiGian, setTaskThoiGian] = useState('20 phút');

  useEffect(() => {
    setTaskThoiGian(getDefaultDuration(taskLoaiBai));
    setTaskSelectedQuestionTypes([]);
  }, [taskLoaiBai]);

  const classOptionsReal = ['Lớp 2 - 4 - 6', 'Lớp luyện thi', 'Lớp 3 - 5 - 7'];
  const classOptions = [...classOptionsReal, 'Tất cả'];

  const toggleClass = (cls: string) => {
    if (cls === 'Tất cả') {
      setTaskSelectedClasses(prev =>
        prev.length === classOptionsReal.length ? [] : [...classOptionsReal]
      );
      return;
    }
    setTaskSelectedClasses(prev =>
      prev.includes(cls) ? prev.filter(c => c !== cls) : [...prev, cls]
    );
  };

  const task1QuestionTypes = ['Line Graph', 'Bar Chart', 'Pie Chart', 'Table', 'Map', 'Process Diagram', 'Multiple Graphs'];
  const task2QuestionTypes = ['Opinion', 'Discussion', 'Problem - Solution', 'Advantage - Disadvantage', 'Two-part Question'];

  const getQuestionTypes = () => {
    if (taskLoaiBai === 'Task 1') return { 'Task 1': task1QuestionTypes };
    if (taskLoaiBai === 'Task 2') return { 'Task 2': task2QuestionTypes };
    return { 'Task 1': task1QuestionTypes, 'Task 2': task2QuestionTypes };
  };

  const toggleQuestionType = (type: string) => {
    setTaskSelectedQuestionTypes(prev =>
      prev.includes(type) ? prev.filter(t => t !== type) : [...prev, type]
    );
  };

  const handleHanNopChange = (value: string) => {
    setTaskHanNop(value);
    setTaskDateError(value < taskNgayMo);
  };

  const handleNgayMoChange = (value: string) => {
    setTaskNgayMo(value);
    setTaskDateError(taskHanNop < value);
  };

  const thoiGianOptions = ['20 phút', '30 phút', '40 phút', '60 phút', 'Không giới hạn'];

  const isNgayMoPast = (() => {
    const dt = new Date(`${taskNgayMo}T${taskGioMo}`);
    return dt < new Date();
  })();

  const isDeNgauNhienValid = taskTab !== 'de-ngau-nhien' || taskSelectedQuestionTypes.length > 0;

  const isFormValid =
    taskTenBaiTap.trim().length > 0 &&
    taskSelectedClasses.length > 0 &&
    !taskDateError &&
    !isNgayMoPast &&
    isDeNgauNhienValid;

  const showChoXemHuongDan = taskLoaiBai !== 'Full Exam';

  const handleCreateTask = () => {
    if (!isFormValid) return;
    setIsCreateTaskOpen(false);
    setTaskTenBaiTap('');
    setTaskDeBai('');
    setTaskDeBaiTask2('');
    setTaskLuuY('');
    setTaskSelectedClasses([]);
    setTaskLoaiBai('Task 1');
    setTaskHinhThuc('Bài tập');
    setTaskTab('tu-tao-de');
    setTaskImageFile(null);
    setTaskSelectedQuestionTypes([]);
    setTaskDateError(false);
    setTaskChoXemTruocDe(false);
    setTaskChoPhepNopMuon(false);
    setTaskChoXemHuongDan(false);
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] p-8 w-full">
      {/* Create Roadmap modal */}
      <CreateRoadmapModal
        open={isCreateRoadmapOpen}
        onOpenChange={setIsCreateRoadmapOpen}
        context="class"
        defaultClass="Lớp 2 - 4 - 6"
      />

      {/* Dialog for Adding Student */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="sm:max-w-[500px] p-8 rounded-2xl border-none">
          <DialogHeader className="mb-6">
            <DialogTitle className="text-2xl font-bold text-gray-900">Thêm học viên</DialogTitle>
          </DialogHeader>
          
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-900">Email</label>
              <div className="relative">
                <Input 
                  placeholder="Nhập email của học viên" 
                  className="h-12 bg-white border border-gray-200 rounded-xl px-4 text-gray-600 focus-visible:ring-1 focus-visible:ring-[#1fb2aa]"
                  value={emailInput}
                  onChange={(e) => {
                    const value = e.target.value;
                    setEmailInput(value);
                    setShowSuggestions(value.length > 0);
                  }}
                  onFocus={() => emailInput.length > 0 && setShowSuggestions(true)}
                />
                
                {showSuggestions && filteredSuggestions.length > 0 && (
                  <div className="absolute top-full left-0 w-full mt-1 bg-white border border-gray-100 rounded-xl shadow-lg z-50 overflow-hidden">
                    {filteredSuggestions.map(suggestion => (
                      <div
                        key={suggestion}
                        onMouseDown={(e) => handleSuggestionClick(e, suggestion)}
                        className="w-full text-left px-4 py-3 text-sm text-gray-600 hover:bg-gray-50 cursor-pointer transition-colors border-b border-gray-50 last:border-0"
                      >
                        {suggestion}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="flex flex-wrap gap-2 pt-2">
              {selectedEmails.map(email => (
                <div 
                  key={email}
                  className="flex items-center gap-2 px-4 py-1.5 bg-[#f0f9f9] border border-[#1fb2aa]/20 rounded-full text-sm text-gray-700 font-medium"
                >
                  <span className="text-[#0d7377]">{email}</span>
                  <button onClick={() => toggleEmail(email)} className="text-gray-400 hover:text-[#1fb2aa] transition-colors">
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>

            <div className="flex justify-end pt-4">
              <Button 
                onClick={handleAddStudents}
                disabled={selectedEmails.length === 0}
                className="bg-[#1fb2aa] hover:bg-[#1fb2aa]/90 text-white rounded-xl h-11 px-8 font-bold disabled:opacity-50"
              >
                Thêm
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Dialog for Tạo bài tập */}
      <Dialog open={isCreateTaskOpen} onOpenChange={setIsCreateTaskOpen}>
        <DialogContent className="sm:max-w-[580px] p-0 rounded-2xl border-none overflow-hidden flex flex-col" style={{ maxHeight: '90vh' }}>
          <div className="px-8 pt-4 pb-3 border-b border-gray-100 shrink-0">
            <h2 className="text-xl font-bold text-gray-900 text-center">Nội dung bài tập</h2>
          </div>

          <div className="overflow-y-auto flex-1 px-8 py-4 space-y-4 thin-scrollbar">

            {/* Row: Loại bài + Hình thức — custom dropdowns */}
            <div className="grid grid-cols-2 gap-4">
              {/* Loại bài */}
              <div className="space-y-1.5">
                <label className="text-sm font-bold text-gray-900">Loại bài</label>
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => { setTaskLoaiBaiDropdownOpen(v => !v); setTaskHinhThucDropdownOpen(false); setTaskThoiGianDropdownOpen(false); setTaskClassDropdownOpen(false); }}
                    className="w-full h-10 px-3 border border-gray-200 rounded-lg text-sm text-gray-700 bg-white hover:border-[#1fb2aa] focus:outline-none focus:ring-1 focus:ring-[#1fb2aa] flex items-center justify-between"
                  >
                    {taskLoaiBai} <ChevronDown className="h-3.5 w-3.5 text-gray-400" />
                  </button>
                  {taskLoaiBaiDropdownOpen && (
                    <div className="absolute top-full left-0 w-full mt-1 bg-white border border-gray-100 rounded-xl shadow-lg z-50 overflow-hidden">
                      {(['Task 1', 'Task 2', 'Full Exam'] as const).map(opt => (
                        <div key={opt} onMouseDown={e => { e.preventDefault(); setTaskLoaiBai(opt); setTaskLoaiBaiDropdownOpen(false); }}
                          className={`px-4 py-2.5 text-sm cursor-pointer transition-colors ${taskLoaiBai === opt ? 'bg-[#f0fdfa] text-[#1fb2aa] font-bold' : 'text-gray-700 hover:bg-gray-50'}`}>
                          {opt}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Hình thức */}
              <div className="space-y-1.5">
                <label className="text-sm font-bold text-gray-900">Hình thức</label>
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => { setTaskHinhThucDropdownOpen(v => !v); setTaskLoaiBaiDropdownOpen(false); setTaskThoiGianDropdownOpen(false); setTaskClassDropdownOpen(false); }}
                    className="w-full h-10 px-3 border border-gray-200 rounded-lg text-sm text-gray-700 bg-white hover:border-[#1fb2aa] focus:outline-none focus:ring-1 focus:ring-[#1fb2aa] flex items-center justify-between"
                  >
                    {taskHinhThuc} <ChevronDown className="h-3.5 w-3.5 text-gray-400" />
                  </button>
                  {taskHinhThucDropdownOpen && (
                    <div className="absolute top-full left-0 w-full mt-1 bg-white border border-gray-100 rounded-xl shadow-lg z-50 overflow-hidden">
                      {(['Bài tập', 'Bài thi'] as const).map(opt => (
                        <div key={opt} onMouseDown={e => { e.preventDefault(); setTaskHinhThuc(opt); setTaskHinhThucDropdownOpen(false); }}
                          className={`px-4 py-2.5 text-sm cursor-pointer transition-colors ${taskHinhThuc === opt ? 'bg-[#f0fdfa] text-[#1fb2aa] font-bold' : 'text-gray-700 hover:bg-gray-50'}`}>
                          {opt}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Áp dụng cho lớp */}
            <div className="space-y-1.5">
              <label className="text-sm font-bold text-gray-900">Áp dụng cho lớp <span className="text-red-500">*</span></label>
              <div className="flex flex-wrap items-center gap-2">
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => { setTaskClassDropdownOpen(v => !v); setTaskLoaiBaiDropdownOpen(false); setTaskHinhThucDropdownOpen(false); setTaskThoiGianDropdownOpen(false); }}
                    className="h-10 px-4 border border-gray-200 rounded-lg text-sm text-gray-500 bg-white hover:border-[#1fb2aa] focus:outline-none focus:ring-1 focus:ring-[#1fb2aa] flex items-center gap-2"
                  >
                    Danh sách lớp <ChevronDown className="h-3.5 w-3.5" />
                  </button>
                  {taskClassDropdownOpen && (
                    <div className="absolute top-full left-0 mt-1 bg-white border border-gray-100 rounded-xl shadow-lg z-50 overflow-hidden min-w-[170px]">
                      {classOptions.map(cls => {
                        const isAllSelected = cls === 'Tất cả' && taskSelectedClasses.length === classOptionsReal.length;
                        const isSelected = cls !== 'Tất cả' ? taskSelectedClasses.includes(cls) : isAllSelected;
                        return (
                          <div
                            key={cls}
                            onMouseDown={e => { e.preventDefault(); toggleClass(cls); }}
                            className={`px-4 py-2.5 text-sm cursor-pointer transition-colors ${isSelected ? 'bg-[#f0fdfa] text-[#1fb2aa] font-bold' : 'text-gray-700 hover:bg-gray-50'}`}
                          >
                            {cls}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
                {taskSelectedClasses.map(cls => (
                  <div key={cls} className="flex items-center gap-1.5 px-3 py-1.5 bg-[#f0fdfa] border border-[#1fb2aa]/30 rounded-full text-xs font-bold text-[#0d7377]">
                    <span>{cls}</span>
                    <button onClick={() => toggleClass(cls)} className="text-gray-400 hover:text-[#1fb2aa]"><X className="h-3 w-3" /></button>
                  </div>
                ))}
              </div>
            </div>

            {/* Tabs: Tự tạo đề / Đề ngẫu nhiên — two separate toggle buttons */}
            <div className="flex gap-3">
              <button
                onClick={() => setTaskTab('tu-tao-de')}
                className={`flex-1 py-2.5 text-sm font-bold rounded-lg border transition-all ${taskTab === 'tu-tao-de' ? 'bg-[#1fb2aa] text-white border-[#1fb2aa]' : 'bg-white text-gray-500 border-gray-200 hover:border-[#1fb2aa] hover:text-[#1fb2aa]'}`}
              >
                Đề của bạn
              </button>
              <button
                onClick={() => setTaskTab('de-ngau-nhien')}
                className={`flex-1 py-2.5 text-sm font-bold rounded-lg border transition-all ${taskTab === 'de-ngau-nhien' ? 'bg-[#1fb2aa] text-white border-[#1fb2aa]' : 'bg-white text-gray-500 border-gray-200 hover:border-[#1fb2aa] hover:text-[#1fb2aa]'}`}
              >
                Đề ngẫu nhiên
              </button>
            </div>

            {/* ── ĐỀ CỦA BẠN content ── */}
            {taskTab === 'tu-tao-de' && (
              <div className="space-y-4">
                {/* Tên */}
                <div className="space-y-1.5">
                  <label className="text-sm font-bold text-gray-900">Tên <span className="text-red-500">*</span></label>
                  <div className="relative">
                    <Input
                      value={taskTenBaiTap}
                      onChange={e => setTaskTenBaiTap(e.target.value.slice(0, 100))}
                      maxLength={100}
                      placeholder="Nhập tên cho bài tập / bài thi được giao"
                      className="h-10 border border-gray-200 rounded-lg px-3 pr-14 text-sm focus-visible:ring-1 focus-visible:ring-[#1fb2aa]"
                    />
                    <span className="absolute top-1/2 -translate-y-1/2 right-3 text-[11px] text-gray-400">{taskTenBaiTap.length}/100</span>
                  </div>
                </div>

                {/* Task 1 section */}
                {(taskLoaiBai === 'Task 1' || taskLoaiBai === 'Full Exam') && (
                  <div className="space-y-3">
                    {taskLoaiBai === 'Full Exam' && <p className="text-xs font-bold text-[#1fb2aa] uppercase tracking-wide">Task 1</p>}
                    <div className="space-y-1.5">
                      <label className="text-sm font-bold text-gray-900">Ảnh biểu đồ / bảng <span className="text-red-500">*</span></label>
                      <div
                        onClick={() => taskImageRef.current?.click()}
                        className="w-full h-24 border-2 border-dashed border-gray-300 rounded-xl flex flex-col items-center justify-center gap-1.5 cursor-pointer hover:border-[#1fb2aa] hover:bg-[#f0fdfa]/40 transition-all"
                      >
                        {taskImageFile ? (
                          <span className="text-sm text-[#1fb2aa] font-medium">{taskImageFile.name}</span>
                        ) : (
                          <>
                            <ImagePlus className="h-5 w-5 text-gray-300" />
                            <span className="text-xs text-gray-400">Nhấn để tải ảnh lên</span>
                          </>
                        )}
                      </div>
                      <input ref={taskImageRef} type="file" accept="image/*" className="hidden" onChange={e => setTaskImageFile(e.target.files?.[0] || null)} />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-sm font-bold text-gray-900">Đề bài <span className="text-red-500">*</span></label>
                      <textarea
                        value={taskDeBai}
                        onChange={e => setTaskDeBai(e.target.value)}
                        placeholder="Nhập nội dung đề"
                        rows={3}
                        className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-700 bg-white resize-none focus:outline-none focus:ring-1 focus:ring-[#1fb2aa] placeholder:text-gray-400"
                      />
                    </div>
                    {taskLoaiBai === 'Task 1' && (
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={taskChoXemTruocDe}
                          onChange={e => setTaskChoXemTruocDe(e.target.checked)}
                          className="w-4 h-4 rounded border-gray-300 accent-[#1fb2aa]"
                        />
                        <span className="text-sm text-gray-700">Cho học viên xem trước đề</span>
                      </label>
                    )}
                  </div>
                )}

                {/* Task 2 section */}
                {(taskLoaiBai === 'Task 2' || taskLoaiBai === 'Full Exam') && (
                  <div className="space-y-3">
                    {taskLoaiBai === 'Full Exam' && <p className="text-xs font-bold text-[#1fb2aa] uppercase tracking-wide">Task 2</p>}
                    <div className="space-y-1.5">
                      <label className="text-sm font-bold text-gray-900">Đề bài <span className="text-red-500">*</span></label>
                      <textarea
                        value={taskLoaiBai === 'Full Exam' ? taskDeBaiTask2 : taskDeBai}
                        onChange={e => taskLoaiBai === 'Full Exam' ? setTaskDeBaiTask2(e.target.value) : setTaskDeBai(e.target.value)}
                        placeholder="Nhập nội dung đề"
                        rows={3}
                        className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-700 bg-white resize-none focus:outline-none focus:ring-1 focus:ring-[#1fb2aa] placeholder:text-gray-400"
                      />
                    </div>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={taskChoXemTruocDe}
                        onChange={e => setTaskChoXemTruocDe(e.target.checked)}
                        className="w-4 h-4 rounded border-gray-300 accent-[#1fb2aa]"
                      />
                      <span className="text-sm text-gray-700">Cho học viên xem trước đề</span>
                    </label>
                  </div>
                )}

                {/* Lưu ý cho học viên */}
                <div className="space-y-1.5">
                  <label className="text-sm font-bold text-gray-900">Lưu ý cho học viên</label>
                  <textarea
                    value={taskLuuY}
                    onChange={e => setTaskLuuY(e.target.value)}
                    placeholder={`Bạn có thể thêm lưu ý cho học viên trước khi làm bài.\nVí dụ "Chỉ cần viết Overview cho đề bài"`}
                    rows={3}
                    className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-700 bg-white resize-none focus:outline-none focus:ring-1 focus:ring-[#1fb2aa] placeholder:text-gray-400"
                  />
                </div>
              </div>
            )}

            {/* ── ĐỀ NGẪU NHIÊN content ── */}
            {taskTab === 'de-ngau-nhien' && (
              <div className="space-y-4">
                {/* Tên */}
                <div className="space-y-1.5">
                  <label className="text-sm font-bold text-gray-900">Tên <span className="text-red-500">*</span></label>
                  <div className="relative">
                    <Input
                      value={taskTenBaiTap}
                      onChange={e => setTaskTenBaiTap(e.target.value.slice(0, 100))}
                      maxLength={100}
                      placeholder="Nhập tên cho bài tập / bài thi được giao"
                      className="h-10 border border-gray-200 rounded-lg px-3 pr-14 text-sm focus-visible:ring-1 focus-visible:ring-[#1fb2aa]"
                    />
                    <span className="absolute top-1/2 -translate-y-1/2 right-3 text-[11px] text-gray-400">{taskTenBaiTap.length}/100</span>
                  </div>
                </div>

                <p className="text-sm text-gray-400">Hệ thống sẽ tự động chọn đề ngẫu nhiên phù hợp với loại bài.</p>

                {/* Question type checkboxes */}
                <div className="space-y-3">
                  <label className="text-sm font-bold text-gray-900">Chọn dạng đề bạn muốn <span className="text-red-500">*</span></label>
                  {taskSelectedQuestionTypes.length === 0 && (
                    <p className="text-xs text-red-400 font-medium">Vui lòng chọn ít nhất một dạng đề.</p>
                  )}
                  {Object.entries(getQuestionTypes()).map(([section, types]) => (
                    <div key={section} className="space-y-2">
                      <p className="text-xs font-bold text-gray-500">{section}:</p>
                      <div className="grid grid-cols-3 gap-x-4 gap-y-2">
                        {types.map(type => (
                          <label key={type} className="flex items-center gap-2 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={taskSelectedQuestionTypes.includes(type)}
                              onChange={() => toggleQuestionType(type)}
                              className="w-4 h-4 rounded border-gray-300 accent-[#1fb2aa] shrink-0"
                            />
                            <span className="text-sm text-gray-700">{type}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Cho học viên xem trước đề */}
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={taskChoXemTruocDe}
                    onChange={e => setTaskChoXemTruocDe(e.target.checked)}
                    className="w-4 h-4 rounded border-gray-300 accent-[#1fb2aa]"
                  />
                  <span className="text-sm text-gray-700">Cho học viên xem trước đề</span>
                </label>

                {/* Lưu ý */}
                <div className="space-y-1.5">
                  <label className="text-sm font-bold text-gray-900">Lưu ý cho học viên</label>
                  <textarea
                    value={taskLuuY}
                    onChange={e => setTaskLuuY(e.target.value)}
                    placeholder={`Bạn có thể thêm lưu ý cho học viên trước khi làm bài.\nVí dụ "Chỉ cần viết Overview cho đề bài"`}
                    rows={3}
                    className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-700 bg-white resize-none focus:outline-none focus:ring-1 focus:ring-[#1fb2aa] placeholder:text-gray-400"
                  />
                </div>
              </div>
            )}

            {/* Ngày mở */}
            <div className="space-y-1.5">
              <label className="text-sm font-bold text-gray-900">Ngày mở</label>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2">
                  <span className="text-xs text-gray-500 font-medium">Ngày</span>
                  <Input
                    type="date"
                    value={taskNgayMo}
                    onChange={e => handleNgayMoChange(e.target.value)}
                    className={`h-9 border rounded-lg px-3 text-sm focus-visible:ring-1 w-[150px] ${isNgayMoPast ? 'border-red-400 focus-visible:ring-red-400' : 'border-gray-200 focus-visible:ring-[#1fb2aa]'}`}
                  />
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-gray-500 font-medium">Giờ</span>
                  <Input
                    type="time"
                    value={taskGioMo}
                    onChange={e => setTaskGioMo(e.target.value)}
                    className={`h-9 border rounded-lg px-3 text-sm focus-visible:ring-1 w-[110px] ${isNgayMoPast ? 'border-red-400 focus-visible:ring-red-400' : 'border-gray-200 focus-visible:ring-[#1fb2aa]'}`}
                  />
                </div>
              </div>
              {isNgayMoPast && (
                <p className="text-xs text-red-500 font-medium">Ngày mở không thể là thời điểm trong quá khứ.</p>
              )}
            </div>

            {/* Hạn nộp */}
            <div className="space-y-1.5">
              <label className="text-sm font-bold text-gray-900">Hạn nộp</label>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2">
                  <span className="text-xs text-gray-500 font-medium">Ngày</span>
                  <Input
                    type="date"
                    value={taskHanNop}
                    onChange={e => handleHanNopChange(e.target.value)}
                    className={`h-9 border rounded-lg px-3 text-sm focus-visible:ring-1 w-[150px] ${taskDateError ? 'border-red-400 focus-visible:ring-red-400' : 'border-gray-200 focus-visible:ring-[#1fb2aa]'}`}
                  />
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-gray-500 font-medium">Giờ</span>
                  <Input
                    type="time"
                    value={taskGioHanNop}
                    onChange={e => setTaskGioHanNop(e.target.value)}
                    className={`h-9 border rounded-lg px-3 text-sm focus-visible:ring-1 w-[110px] ${taskDateError ? 'border-red-400 focus-visible:ring-red-400' : 'border-gray-200 focus-visible:ring-[#1fb2aa]'}`}
                  />
                </div>
              </div>
              {taskDateError && <p className="text-xs text-red-500 font-medium">Hạn nộp không thể trước ngày mở bài.</p>}
            </div>

            {/* Thời gian làm bài — custom dropdown */}
            <div className="space-y-1.5">
              <label className="text-sm font-bold text-gray-900">Thời gian làm bài <span className="text-red-500">*</span></label>
              <div className="relative w-fit">
                <button
                  type="button"
                  onClick={() => { setTaskThoiGianDropdownOpen(v => !v); setTaskLoaiBaiDropdownOpen(false); setTaskHinhThucDropdownOpen(false); setTaskClassDropdownOpen(false); }}
                  className="h-10 px-4 border border-gray-200 rounded-lg text-sm text-gray-700 bg-white hover:border-[#1fb2aa] focus:outline-none focus:ring-1 focus:ring-[#1fb2aa] flex items-center gap-3 min-w-[160px]"
                >
                  {taskThoiGian} <ChevronDown className="h-3.5 w-3.5 text-gray-400 ml-auto" />
                </button>
                {taskThoiGianDropdownOpen && (
                  <div className="absolute top-full left-0 mt-1 bg-white border border-gray-100 rounded-xl shadow-lg z-50 overflow-hidden min-w-[160px]">
                    {thoiGianOptions.map(opt => (
                      <div key={opt} onMouseDown={e => { e.preventDefault(); setTaskThoiGian(opt); setTaskThoiGianDropdownOpen(false); }}
                        className={`px-4 py-2.5 text-sm cursor-pointer transition-colors ${taskThoiGian === opt ? 'bg-[#f0fdfa] text-[#1fb2aa] font-bold' : 'text-gray-700 hover:bg-gray-50'}`}>
                        {opt}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Checkboxes */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={taskChoPhepNopMuon}
                  onChange={e => setTaskChoPhepNopMuon(e.target.checked)}
                  className="w-4 h-4 rounded border-gray-300 accent-[#1fb2aa]"
                />
                <InfoTooltip text="Cho phép học viên nộp bài dù đã quá hạn nộp. Ví dụ Hạn nộp là 20:00 14/4/2026, học viên vẫn có thể nộp bài vào lúc 20:10 14/4/2026. Nếu không, hệ thống sẽ tự động nộp bài khi đến Hạn nộp." />
                <span className="text-sm text-gray-700">Cho phép nộp muộn</span>
              </label>
              {showChoXemHuongDan && (
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={taskChoXemHuongDan}
                    onChange={e => setTaskChoXemHuongDan(e.target.checked)}
                    className="w-4 h-4 rounded border-gray-300 accent-[#1fb2aa]"
                  />
                  <InfoTooltip text="Cho phép học viên xem ý tưởng và phân tích từ Writing Assistant. Chỉ áp dụng nếu loại bài là Task 1 hoặc Task 2." />
                  <span className="text-sm text-gray-700">Cho phép xem phân tích và gợi ý từ AI</span>
                </label>
              )}
            </div>
          </div>

          {/* Footer buttons */}
          <div className="px-8 py-4 border-t border-gray-100 shrink-0 flex gap-3">
            <Button
              variant="outline"
              className="flex-1 h-11 rounded-xl font-bold border-gray-200 text-gray-600"
              onClick={() => setIsCreateTaskOpen(false)}
            >
              Huỷ
            </Button>
            <Button
              className="flex-1 h-11 rounded-xl font-bold bg-[#1fb2aa] hover:bg-[#1fb2aa]/90 text-white disabled:opacity-50"
              onClick={handleCreateTask}
              disabled={!isFormValid}
            >
              Tạo
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      <div className="w-full space-y-8">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-900">Lớp 6.0 | Sáng T2 - T4 - T6</h1>
          <div className="flex items-center gap-3">
            {hasClassRoadmap ? (
              <Button
                onClick={() => setLocation("/roadmap")}
                variant="outline"
                className="border-[#183A68] text-[#183A68] hover:bg-[#f1f5f9] rounded-lg h-11 px-6 font-bold text-sm shadow-sm"
                data-testid="button-view-roadmap-class"
              >
                Xem roadmap
              </Button>
            ) : (
              <Button
                onClick={() => setIsCreateRoadmapOpen(true)}
                variant="outline"
                className="border-[#183A68] text-[#183A68] hover:bg-[#f1f5f9] rounded-lg h-11 px-6 font-bold text-sm shadow-sm"
                data-testid="button-create-roadmap-class"
              >
                Tạo roadmap
              </Button>
            )}
            <Button
              onClick={() => setLocation("/assignment_management")}
              variant="outline"
              className="border-[#1fb2aa] text-[#1fb2aa] hover:bg-[#f0fdfa] rounded-lg h-11 px-6 font-bold text-sm shadow-sm"
            >
              Quản lý bài tập
            </Button>
            <Button 
              onClick={() => setIsModalOpen(true)}
              className="bg-[#1fb2aa] hover:bg-[#1fb2aa]/90 text-white rounded-lg h-11 px-6 font-bold text-sm shadow-sm"
            >
              Thêm học viên
            </Button>
          </div>
        </div>
        
        {/* Top Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="rounded-2xl border border-gray-200 shadow-md bg-[#f0fdfa]/60 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
            <CardContent className="p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-[#1fb2aa] flex items-center justify-center text-white">
                    <Target className="w-4 h-4" />
                  </div>
                  <span className="font-bold text-gray-900 text-lg">Điểm mục tiêu</span>
                </div>
                <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-400 hover:text-[#1fb2aa]" onClick={handleOpenSettings}>
                  <Settings className="h-4 w-4" />
                </Button>
              </div>
              
              <div className="bg-white rounded-2xl p-5 shadow-md border border-gray-50">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-lg font-bold text-gray-500 tracking-wider">Mục tiêu</span>
                  <span className="text-3xl font-bold text-[#1fb2aa]">{targetScore.toFixed(1)}</span>
                </div>
                <Progress value={85} className="h-2 bg-gray-200" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white rounded-2xl p-3 border border-gray-50 shadow-md">
                  <p className="text-[12px] font-bold text-gray-500 mb-1 tracking-wider">Từ</p>
                  <p className="text-xs font-bold text-[#1fb2aa]">{startDate.split('-').reverse().join('/')}</p>
                </div>
                <div className="bg-white rounded-2xl p-3 border border-gray-50 shadow-md">
                  <p className="text-[12px] font-bold text-gray-500 mb-1 tracking-wider">Đến</p>
                  <p className="text-xs font-bold text-[#1fb2aa]">{endDate.split('-').reverse().join('/')}</p>
                </div>
              </div>
              <Progress value={60} className="h-2 bg-gray-200" />
            </CardContent>
          </Card>

          <Card className="rounded-2xl border border-gray-200 shadow-md bg-[#f0fdfa]/60 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
            <CardContent className="p-6 space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-[#1fb2aa] flex items-center justify-center text-white">
                  <Trophy className="w-4 h-4" />
                </div>
                <span className="font-bold text-gray-900 text-lg">Tổng số bài viết</span>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-md border border-gray-50 flex flex-col items-center justify-center text-center">
                <span className="text-4xl font-bold text-[#1fb2aa]">48</span>
                <span className="text-[15px] font-bold text-gray-500 mt-2 tracking-wider">Tổng số bài viết</span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white rounded-2xl p-3 border border-gray-50 shadow-md">
                  <p className="text-[12px] font-bold text-gray-500 mb-1 tracking-wider">Task 1</p>
                  <p className="text-sm font-bold text-[#1fb2aa]">28 bài</p>
                </div>
                <div className="bg-white rounded-2xl p-3 border border-gray-50 shadow-md">
                  <p className="text-[12px] font-bold text-gray-500 mb-1 tracking-wider">Task 2</p>
                  <p className="text-sm font-bold text-[#1fb2aa]">20 bài</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-2xl border border-gray-200 shadow-md bg-[#f0fdfa]/60 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
            <CardContent className="p-6 space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-[#1fb2aa] flex items-center justify-center text-white">
                  <FileText className="w-4 h-4" />
                </div>
                <span className="font-bold text-gray-900 text-lg">Tổng quan tiến độ</span>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-md border border-gray-50 flex flex-col items-center justify-center text-center">
                <span className="text-4xl font-bold text-[#1fb2aa]">7.4</span>
                <span className="text-[15px] font-bold text-gray-500 mt-2 tracking-wider">Điểm trung bình lớp</span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white rounded-2xl p-3 border border-gray-50 shadow-md">
                  <p className="text-[12px] font-bold text-gray-500 mb-1 tracking-wider">Mức điểm tăng thêm</p>
                  <p className="text-sm font-bold text-[#1fb2aa]">+0.4</p>
                </div>
                <div className="bg-white rounded-2xl p-3 border border-gray-50 shadow-md">
                  <p className="text-[12px] font-bold text-gray-500 mb-1 tracking-wider">Số học viên đạt aim</p>
                  <p className="text-sm font-bold">
                    <span className="text-gray-400">0</span>
                    <span className="text-[#1fb2aa]">/10</span>
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Dialog for Settings */}
        <Dialog open={isSettingsOpen} onOpenChange={setIsSettingsOpen}>
          <DialogContent className="sm:max-w-[400px] p-8 rounded-2xl border-none">
            <DialogHeader className="mb-6">
              <DialogTitle className="text-2xl font-bold text-gray-900">Cài đặt mục tiêu</DialogTitle>
            </DialogHeader>
            
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-900">Điểm mục tiêu</label>
                <Input 
                  type="number"
                  step="0.5"
                  min="0"
                  max="9"
                  value={tempSettings.score}
                  onChange={(e) => setTempSettings({ ...tempSettings, score: parseFloat(e.target.value) })}
                  className="h-12 bg-white border border-gray-200 rounded-xl px-4 text-gray-600 focus-visible:ring-1 focus-visible:ring-[#1fb2aa]"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-900">Từ</label>
                  <Input 
                    type="date"
                    value={tempSettings.start}
                    onChange={(e) => setTempSettings({ ...tempSettings, start: e.target.value })}
                    className="h-12 bg-white border border-gray-200 rounded-xl px-4 text-gray-600 focus-visible:ring-1 focus-visible:ring-[#1fb2aa]"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-900">Đến</label>
                  <Input 
                    type="date"
                    value={tempSettings.end}
                    onChange={(e) => setTempSettings({ ...tempSettings, end: e.target.value })}
                    className="h-12 bg-white border border-gray-200 rounded-xl px-4 text-gray-600 focus-visible:ring-1 focus-visible:ring-[#1fb2aa]"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4">
                <Button 
                  variant="ghost"
                  onClick={() => setIsSettingsOpen(false)}
                  className="bg-white border border-gray-200 rounded-xl h-11 px-6 font-bold text-gray-500"
                >
                  Huỷ
                </Button>
                <Button 
                  onClick={handleSaveSettings}
                  className="bg-[#1fb2aa] hover:bg-[#1fb2aa]/90 text-white rounded-xl h-11 px-8 font-bold"
                >
                  Lưu
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        {/* Charts Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <ChartCard 
            title="Điểm trung bình cả lớp" 
            tabs={['Task 1', 'Task 2', 'Virtual Exam']} 
            activeMainTab={chart1MainTab}
            setActiveMainTab={setChart1MainTab}
            data={overallDatasets[chart1MainTab] || [0,0,0,0,0,0,0]}
          />
          <ChartCard 
            title="Điểm trung bình theo tiêu chí" 
            tabs={chart2Tabs} 
            activeMainTab={chart2MainTab}
            setActiveMainTab={setChart2MainTab}
            data={criterionDatasets[chart2MainTab] || [0,0,0,0,0,0,0]}
            headerExtra={
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm" className="h-5 border-gray-400 text-xs font-bold gap-2">
                    {chart2Task}
                    <ChevronDown className="h-3 w-3" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-32">
                  <DropdownMenuItem onClick={() => setChart2Task('Task 1')} className="text-xs font-bold">
                    Task 1
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setChart2Task('Task 2')} className="text-xs font-bold">
                    Task 2
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            }
          />
        </div>

        {/* Students Table Section */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-300">
          <div className="p-4 border-b border-gray-100 flex items-center gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <Input 
                placeholder="Tìm bằng tên học viên hoặc email" 
                className="pl-10 bg-[#f8fafc] border-gray-200 rounded-lg h-10 text-sm"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sm font-bold text-gray-700 whitespace-nowrap">Lọc bài mới</span>
              <Switch 
                checked={filterNew}
                onCheckedChange={setFilterNew}
                className="data-[state=checked]:bg-[#1fb2aa]"
              />
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-gray-100 bg-white">
                  <th className="w-8 px-4 py-4"></th>
                  <th className="px-4 py-4 text-xs font-bold text-gray-900">Tên học viên</th>
                  <th className="px-4 py-4 text-xs font-bold text-gray-900 text-left">Email</th>
                  <th className="px-4 py-4 text-xs font-bold text-gray-900 text-center">Điểm trung bình</th>
                  <th className="px-4 py-4 text-xs font-bold text-gray-900 text-center">Tổng bài viết</th>
                </tr>
              </thead>
              <tbody>
                {filteredStudents.map((student) => (
                  <tr 
                    key={student.id} 
                    className="border-b border-gray-50 last:border-0 hover:bg-gray-50/50 transition-colors cursor-pointer"
                    onClick={() => setLocation("/student-pt")}
                  >
                    <td className="px-4 py-5 text-center">
                      {student.hasNewSubmissions && (
                        <div className="w-2 h-2 rounded-full bg-red-500 mx-auto shadow-[0_0_8px_rgba(239,68,68,0.4)]" />
                      )}
                    </td>
                    <td className="px-4 py-5 text-sm font-medium text-gray-900">
                      <Link href="/student-pt" className="hover:text-[#1fb2aa] transition-colors cursor-pointer">
                        {student.name}
                      </Link>
                    </td>
                    <td className="px-4 py-5 text-sm text-gray-500 text-left">{student.email}</td>
                    <td className="px-4 py-5 text-sm text-gray-600 text-center font-semibold">{student.overallScore}</td>
                    <td className="px-4 py-5 text-sm text-gray-600 text-center">{student.totalEssays}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-center gap-2 pt-4 pb-8">
          <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-400">
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button
            variant="secondary"
            className="h-8 w-8 text-sm font-medium bg-[#f0f9f9] text-[#1fb2aa]"
          >
            1
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-400">
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
