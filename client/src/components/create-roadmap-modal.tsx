import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useLocation } from "wouter";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Calendar as CalendarIcon,
  ChevronDown,
  Info,
  Loader2,
  Minus,
  Plus,
  X,
} from "lucide-react";

const PRIMARY = "#183A68";
const NEUTRAL_GREY = "#64748B";
const BORDER_GREY = "#E2E8F0";
const SOFT = "#F1F5F9";

const Q1_OPTIONS = [
  { value: "chua-hoc", label: "Chưa học / vừa mới học IELTS Writing" },
  {
    value: "co-ban",
    label:
      "Biết cách viết cơ bản, biết các dạng đề Task 1 và Task 2 khác nhau nhưng chưa nắm vững",
  },
  {
    value: "nam-vung",
    label:
      "Đã nắm vững kiến thức cơ bản, hiểu rõ cách xử lý của từng dạng đề",
  },
] as const;

const Q2_OPTIONS = [
  { value: "yeu", label: "Yếu" },
  { value: "trung-binh", label: "Trung bình" },
  { value: "tot", label: "Tốt" },
] as const;

const Q2_TOOLTIP = `Yếu: Chưa nắm vững nhiều kiến thức ngữ pháp và từ vựng cơ bản. Khó viết được các câu dài, chứa nhiều thông tin do không có từ vựng hoặc không biết sử dụng cấu trúc ngữ pháp nào.

Trung bình: Nắm vững lý thuyết ngữ pháp và các từ vựng cơ bản nhưng thi thoảng còn quên hoặc nhầm lẫn. Có thể viết các câu dài, nhưng mất nhiều thời gian suy nghĩ, thường xuyên bí từ và mắc lỗi ngữ pháp.

Tốt: Nắm vững các lý thuyết ngữ pháp nâng cao như đảo ngữ, câu điều kiện, phân biệt được sắc thái khác nhau của các từ mang nét nghĩa tương đồng. Có thể viết các câu dài, ít gặp tình trạng bí từ và chỉ thi thoảng sai ngữ pháp do sơ suất.`;

export const CLASS_OPTIONS = [
  "Lớp 2 - 4 - 6",
  "Lớp 3 - 5 - 7",
  "Lớp luyện thi",
];

export const STUDENT_OPTIONS = [
  "Sophia Chen",
  "Ethan Lee",
  "Olivia Kim",
  "Noah Park",
  "Ava Rodriguez",
  "Liam Garcia",
  "Isabella Martinez",
  "Jackson Hernandez",
  "Mia Lopez",
  "Aiden Gonzalez",
];

function Q2InfoTooltip() {
  const [show, setShow] = useState(false);
  const [pos, setPos] = useState({ top: 0, left: 0 });
  const ref = useRef<HTMLButtonElement>(null);

  const handleEnter = () => {
    if (ref.current) {
      const r = ref.current.getBoundingClientRect();
      const tooltipWidth = 360;
      const left = Math.max(
        tooltipWidth / 2 + 12,
        Math.min(
          r.left + r.width / 2,
          window.innerWidth - tooltipWidth / 2 - 12,
        ),
      );
      setPos({ top: r.top - 10, left });
    }
    setShow(true);
  };

  return (
    <>
      <button
        ref={ref}
        type="button"
        className="text-gray-400 hover:text-gray-600 shrink-0 focus:outline-none ml-1 inline-flex items-center"
        onMouseEnter={handleEnter}
        onMouseLeave={() => setShow(false)}
        tabIndex={-1}
        data-testid="tooltip-q2-info"
      >
        <Info className="h-3.5 w-3.5" />
      </button>
      {show &&
        createPortal(
          <div
            className="fixed z-[9999] w-[360px] text-xs text-white bg-gray-800 rounded-xl px-4 py-3 leading-relaxed pointer-events-none shadow-2xl whitespace-pre-line"
            style={{
              top: pos.top,
              left: pos.left,
              transform: "translate(-50%, -100%)",
            }}
          >
            {Q2_TOOLTIP}
            <div
              className="absolute left-1/2 -translate-x-1/2 top-full"
              style={{
                width: 0,
                height: 0,
                borderLeft: "6px solid transparent",
                borderRight: "6px solid transparent",
                borderTop: "6px solid #1f2937",
              }}
            />
          </div>,
          document.body,
        )}
    </>
  );
}

function RadioRow({
  name,
  options,
  value,
  onChange,
  testIdPrefix,
}: {
  name: string;
  options: ReadonlyArray<{ value: string; label: string }>;
  value: string;
  onChange: (v: string) => void;
  testIdPrefix: string;
}) {
  return (
    <div className="space-y-2.5">
      {options.map((opt) => (
        <label
          key={opt.value}
          className="flex items-start gap-3 cursor-pointer select-none"
        >
          <input
            type="radio"
            name={name}
            value={opt.value}
            checked={value === opt.value}
            onChange={() => onChange(opt.value)}
            className="mt-0.5 w-4 h-4 accent-[#183A68] cursor-pointer shrink-0"
            data-testid={`${testIdPrefix}-${opt.value}`}
          />
          <span className="text-sm leading-snug" style={{ color: NEUTRAL_GREY }}>
            {opt.label}
          </span>
        </label>
      ))}
    </div>
  );
}

export interface RoadmapPayload {
  q1: string;
  q2: string;
  examDate: string;
  hoursPerWeek: number;
  scope: "lop" | "ca-nhan";
  className?: string;
  studentNames?: string[];
}

export interface CreateRoadmapModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** "class" -> show Lớp/Cá nhân options. "personal" -> only Cá nhân */
  context: "class" | "personal";
  /** Optional preselected class name (used when context is "class") */
  defaultClass?: string;
  /** Optional preselected students (used when context is "personal") */
  defaultStudents?: string[];
  /** Called after the loading screen, before navigation */
  onCreated?: (payload: RoadmapPayload) => void;
}

export default function CreateRoadmapModal({
  open,
  onOpenChange,
  context,
  defaultClass,
  defaultStudents,
  onCreated,
}: CreateRoadmapModalProps) {
  const [, setLocation] = useLocation();

  const [q1, setQ1] = useState("");
  const [q2, setQ2] = useState("");
  const [q3, setQ3] = useState("");
  const [q4, setQ4] = useState(1);
  const [scope, setScope] = useState<"lop" | "ca-nhan">(
    context === "personal" ? "ca-nhan" : "lop",
  );
  const [selectedClass, setSelectedClass] = useState<string>(
    defaultClass ?? "",
  );
  const [selectedStudents, setSelectedStudents] = useState<string[]>(
    defaultStudents ?? [],
  );
  const [studentInput, setStudentInput] = useState("");
  const [showStudentSuggestions, setShowStudentSuggestions] = useState(false);
  const [classDropdownOpen, setClassDropdownOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const today = new Date();
  const todayStr = today.toISOString().slice(0, 10);

  useEffect(() => {
    if (open) {
      setQ1("");
      setQ2("");
      setQ3("");
      setQ4(1);
      setScope(context === "personal" ? "ca-nhan" : "lop");
      setSelectedClass(defaultClass ?? "");
      setSelectedStudents(defaultStudents ?? []);
      setStudentInput("");
      setClassDropdownOpen(false);
      setShowStudentSuggestions(false);
      setIsLoading(false);
    }
  }, [open, context, defaultClass, defaultStudents]);

  const filteredStudentSuggestions = useMemo(
    () =>
      STUDENT_OPTIONS.filter(
        (s) =>
          s.toLowerCase().includes(studentInput.trim().toLowerCase()) &&
          !selectedStudents.includes(s),
      ),
    [studentInput, selectedStudents],
  );

  const isScopeValid =
    scope === "lop" ? !!selectedClass : selectedStudents.length > 0;

  const isFormValid =
    !!q1 &&
    !!q2 &&
    !!q3 &&
    q3 >= todayStr &&
    q4 >= 1 &&
    q4 <= 10 &&
    isScopeValid;

  const incHours = () => setQ4((v) => (v >= 10 ? 1 : v + 1));
  const decHours = () => setQ4((v) => (v <= 1 ? 10 : v - 1));

  const toggleStudent = (s: string) => {
    setSelectedStudents((prev) =>
      prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s],
    );
    setStudentInput("");
    setShowStudentSuggestions(false);
  };

  const removeStudent = (s: string) => {
    setSelectedStudents((prev) => prev.filter((x) => x !== s));
  };

  const handleSubmit = () => {
    if (!isFormValid) return;
    setIsLoading(true);
    const payload: RoadmapPayload = {
      q1,
      q2,
      examDate: q3,
      hoursPerWeek: q4,
      scope,
      className: scope === "lop" ? selectedClass : undefined,
      studentNames: scope === "ca-nhan" ? selectedStudents : undefined,
    };
    setTimeout(() => {
      try {
        sessionStorage.setItem("roadmapPayload", JSON.stringify(payload));
        sessionStorage.setItem("roadmapShowSuccess", "1");
        sessionStorage.setItem(
          `roadmapCreated:${context}`,
          JSON.stringify({ scope }),
        );
      } catch {}
      onCreated?.(payload);
      setIsLoading(false);
      onOpenChange(false);
      setLocation("/roadmap");
    }, 3000);
  };

  return (
    <>
      <Dialog
        open={open}
        onOpenChange={(o) => {
          if (isLoading) return;
          onOpenChange(o);
        }}
      >
        <DialogContent
          className="sm:max-w-[580px] p-0 rounded-2xl border-none overflow-hidden flex flex-col"
          style={{ maxHeight: "92vh" }}
        >
          <DialogHeader className="px-8 pt-6 pb-3 border-b border-gray-100 shrink-0 space-y-1">
            <DialogTitle
              className="text-xl font-bold text-center"
              style={{ color: PRIMARY }}
            >
              Tạo roadmap
            </DialogTitle>
            <p
              className="text-xs text-center italic"
              style={{ color: NEUTRAL_GREY }}
            >
              Để tạo roadmap phù hợp với học viên, bạn hãy cung cấp các thông
              tin sau
            </p>
          </DialogHeader>

          <div className="overflow-y-auto flex-1 px-8 py-5 space-y-6 thin-scrollbar">
            {/* Q1 */}
            <div className="space-y-3">
              <p className="text-sm font-bold" style={{ color: PRIMARY }}>
                1. Kiến thức về IELTS Writing của học viên
              </p>
              <RadioRow
                name="roadmap-q1"
                options={Q1_OPTIONS}
                value={q1}
                onChange={setQ1}
                testIdPrefix="radio-q1"
              />
            </div>

            {/* Q2 */}
            <div className="space-y-3">
              <p
                className="text-sm font-bold inline-flex items-center"
                style={{ color: PRIMARY }}
              >
                2. Nền tảng ngữ pháp, vốn từ tiếng Anh của học viên
                <Q2InfoTooltip />
              </p>
              <RadioRow
                name="roadmap-q2"
                options={Q2_OPTIONS}
                value={q2}
                onChange={setQ2}
                testIdPrefix="radio-q2"
              />
            </div>

            {/* Q3 */}
            <div className="space-y-2">
              <p className="text-sm font-bold" style={{ color: PRIMARY }}>
                3. Kế hoạch thi dự kiến của học viên
              </p>
              <div className="relative w-[200px]">
                <input
                  type="date"
                  value={q3}
                  min={todayStr}
                  onChange={(e) => setQ3(e.target.value)}
                  className="w-full h-10 rounded-lg border px-3 pr-9 text-sm bg-white focus:outline-none focus:ring-1 focus:ring-[#183A68]"
                  style={{ borderColor: BORDER_GREY, color: PRIMARY }}
                  data-testid="input-q3-exam-date"
                />
                <CalendarIcon
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 h-4 w-4 pointer-events-none"
                  style={{ color: NEUTRAL_GREY }}
                />
              </div>
            </div>

            {/* Q4 */}
            <div className="space-y-2">
              <p className="text-sm font-bold" style={{ color: PRIMARY }}>
                4. Thời gian học viên dự kiến dành ra để học IELTS Writing mỗi
                tuần
              </p>
              <HoursStepper value={q4} onInc={incHours} onDec={decHours} />
            </div>

            <div
              className="border-t border-dashed"
              style={{ borderColor: BORDER_GREY }}
            />

            {/* Q5 */}
            <div className="space-y-3">
              <p className="text-sm font-bold" style={{ color: PRIMARY }}>
                {context === "class"
                  ? "Bạn áp dụng roadmap này cho lớp nào"
                  : "Bạn áp dụng roadmap này cho học viên nào"}
              </p>

              {context === "class" ? (
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <label className="flex items-center gap-2 cursor-pointer select-none w-24 shrink-0">
                      <input
                        type="radio"
                        name="roadmap-scope"
                        value="lop"
                        checked={scope === "lop"}
                        onChange={() => setScope("lop")}
                        className="w-4 h-4 accent-[#183A68] cursor-pointer"
                        data-testid="radio-scope-class"
                      />
                      <span
                        className="text-sm"
                        style={{ color: NEUTRAL_GREY }}
                      >
                        Lớp
                      </span>
                    </label>
                    <ClassDropdown
                      open={classDropdownOpen}
                      setOpen={setClassDropdownOpen}
                      value={selectedClass}
                      onChange={(v) => {
                        setSelectedClass(v);
                        setClassDropdownOpen(false);
                      }}
                      disabled={scope !== "lop"}
                    />
                  </div>
                  <div>
                    <div className="flex items-start gap-4">
                      <label className="flex items-center gap-2 cursor-pointer select-none w-24 shrink-0 pt-2.5">
                        <input
                          type="radio"
                          name="roadmap-scope"
                          value="ca-nhan"
                          checked={scope === "ca-nhan"}
                          onChange={() => setScope("ca-nhan")}
                          className="w-4 h-4 accent-[#183A68] cursor-pointer"
                          data-testid="radio-scope-personal"
                        />
                        <span
                          className="text-sm"
                          style={{ color: NEUTRAL_GREY }}
                        >
                          Cá nhân
                        </span>
                      </label>
                      <StudentMultiSelect
                        disabled={scope !== "ca-nhan"}
                        input={studentInput}
                        setInput={setStudentInput}
                        showSuggestions={showStudentSuggestions}
                        setShowSuggestions={setShowStudentSuggestions}
                        suggestions={filteredStudentSuggestions}
                        selected={selectedStudents}
                        onAdd={toggleStudent}
                        onRemove={removeStudent}
                      />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="flex items-start gap-4">
                    <label className="flex items-center gap-2 select-none w-24 shrink-0 pt-2.5">
                      <input
                        type="radio"
                        name="roadmap-scope"
                        checked
                        readOnly
                        className="w-4 h-4 accent-[#183A68]"
                        data-testid="radio-scope-personal-only"
                      />
                      <span
                        className="text-sm"
                        style={{ color: NEUTRAL_GREY }}
                      >
                        Cá nhân
                      </span>
                    </label>
                    <StudentMultiSelect
                      input={studentInput}
                      setInput={setStudentInput}
                      showSuggestions={showStudentSuggestions}
                      setShowSuggestions={setShowStudentSuggestions}
                      suggestions={filteredStudentSuggestions}
                      selected={selectedStudents}
                      onAdd={toggleStudent}
                      onRemove={removeStudent}
                    />
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="px-8 py-4 border-t border-gray-100 shrink-0 flex gap-3">
            <Button
              variant="outline"
              className="flex-1 h-11 rounded-xl font-bold border-gray-200 text-gray-600"
              onClick={() => onOpenChange(false)}
              data-testid="button-roadmap-cancel"
            >
              Huỷ
            </Button>
            <Button
              className="flex-1 h-11 rounded-xl font-bold text-white disabled:opacity-50"
              style={{ backgroundColor: PRIMARY }}
              onClick={handleSubmit}
              disabled={!isFormValid || isLoading}
              data-testid="button-roadmap-create"
            >
              Tạo
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Loading overlay */}
      {isLoading &&
        createPortal(
          <div
            className="fixed inset-0 z-[10000] flex items-center justify-center"
            style={{ backgroundColor: "rgba(15,23,42,0.55)" }}
            data-testid="overlay-roadmap-loading"
          >
            <div className="bg-white rounded-2xl shadow-2xl px-10 py-8 flex flex-col items-center gap-4 max-w-[380px] mx-4">
              <Loader2
                className="h-10 w-10 animate-spin"
                style={{ color: PRIMARY }}
              />
              <p
                className="text-sm font-semibold text-center"
                style={{ color: PRIMARY }}
              >
                Đang tạo roadmap dựa theo thông tin cung cấp
              </p>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}

function HoursStepper({
  value,
  onInc,
  onDec,
}: {
  value: number;
  onInc: () => void;
  onDec: () => void;
}) {
  return (
    <div
      className="inline-flex items-center h-10 rounded-lg border bg-white overflow-hidden"
      style={{ borderColor: BORDER_GREY }}
    >
      <button
        type="button"
        onClick={onDec}
        className="h-full w-9 flex items-center justify-center hover:bg-gray-50 transition-colors"
        style={{ color: PRIMARY }}
        data-testid="button-q4-decrease"
      >
        <Minus className="h-4 w-4" />
      </button>
      <div
        className="px-4 min-w-[70px] text-center text-sm font-semibold border-x"
        style={{ borderColor: BORDER_GREY, color: PRIMARY }}
        data-testid="text-q4-value"
      >
        {value} tiếng
      </div>
      <button
        type="button"
        onClick={onInc}
        className="h-full w-9 flex items-center justify-center hover:bg-gray-50 transition-colors"
        style={{ color: PRIMARY }}
        data-testid="button-q4-increase"
      >
        <Plus className="h-4 w-4" />
      </button>
    </div>
  );
}

function ClassDropdown({
  open,
  setOpen,
  value,
  onChange,
  disabled,
}: {
  open: boolean;
  setOpen: (b: boolean) => void;
  value: string;
  onChange: (v: string) => void;
  disabled?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node))
        setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open, setOpen]);

  return (
    <div className="relative flex-1 max-w-[260px]" ref={ref}>
      <button
        type="button"
        disabled={disabled}
        onClick={() => setOpen(!open)}
        className="w-full h-10 rounded-lg border bg-white px-3 pr-9 text-left text-sm flex items-center justify-between disabled:opacity-50 disabled:cursor-not-allowed"
        style={{ borderColor: BORDER_GREY, color: value ? PRIMARY : NEUTRAL_GREY }}
        data-testid="dropdown-class"
      >
        <span className="truncate">{value || "Lớp"}</span>
        <ChevronDown className="h-4 w-4 shrink-0" style={{ color: NEUTRAL_GREY }} />
      </button>
      {open && !disabled && (
        <div
          className="absolute z-50 mt-1 w-full bg-white border rounded-lg shadow-lg overflow-hidden"
          style={{ borderColor: BORDER_GREY }}
        >
          {CLASS_OPTIONS.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => onChange(c)}
              className="w-full text-left px-3 py-2 text-sm hover:bg-gray-50"
              style={{ color: PRIMARY }}
              data-testid={`option-class-${c}`}
            >
              {c}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export function StudentMultiSelect({
  disabled,
  input,
  setInput,
  showSuggestions,
  setShowSuggestions,
  suggestions,
  selected,
  onAdd,
  onRemove,
}: {
  disabled?: boolean;
  input: string;
  setInput: (v: string) => void;
  showSuggestions: boolean;
  setShowSuggestions: (b: boolean) => void;
  suggestions: string[];
  selected: string[];
  onAdd: (s: string) => void;
  onRemove: (s: string) => void;
}) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!showSuggestions) return;
    const handler = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [showSuggestions, setShowSuggestions]);

  return (
    <div className="relative flex-1 min-w-0" ref={containerRef}>
      <Input
        placeholder="Tìm học viên"
        disabled={disabled}
        value={input}
        onChange={(e) => {
          setInput(e.target.value);
          setShowSuggestions(true);
        }}
        onFocus={() => setShowSuggestions(true)}
        className="h-10 rounded-lg text-sm bg-white"
        style={{ borderColor: BORDER_GREY, color: PRIMARY }}
        data-testid="input-student-multiselect"
      />
      {showSuggestions && !disabled && suggestions.length > 0 && (
        <div
          className="absolute top-full left-0 w-full mt-1 bg-white border rounded-lg shadow-lg z-50 overflow-hidden max-h-48 overflow-y-auto thin-scrollbar"
          style={{ borderColor: BORDER_GREY }}
        >
          {suggestions.map((s) => (
            <div
              key={s}
              onMouseDown={(e) => {
                e.preventDefault();
                onAdd(s);
              }}
              className="w-full text-left px-3 py-2 text-sm hover:bg-gray-50 cursor-pointer"
              style={{ color: PRIMARY }}
              data-testid={`option-student-${s}`}
            >
              {s}
            </div>
          ))}
        </div>
      )}

      {selected.length > 0 && (
        <div className="flex flex-wrap gap-2 pt-2">
          {selected.map((s) => (
            <div
              key={s}
              className="flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium"
              style={{
                backgroundColor: SOFT,
                border: `1px solid ${BORDER_GREY}`,
                color: PRIMARY,
              }}
              data-testid={`chip-student-${s}`}
            >
              <span>{s}</span>
              <button
                type="button"
                onClick={() => onRemove(s)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
                aria-label={`Bỏ ${s}`}
                data-testid={`button-remove-student-${s}`}
              >
                <X className="h-3 w-3" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
