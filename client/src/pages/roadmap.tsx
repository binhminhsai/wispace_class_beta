import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  ArrowLeft,
  Calendar as CalendarIcon,
  Check,
  ChevronDown,
  Minus,
  Pencil,
  Plus,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  CLASS_OPTIONS,
  STUDENT_OPTIONS,
  StudentMultiSelect,
  type RoadmapPayload,
} from "@/components/create-roadmap-modal";

const PRIMARY = "#183A68";
const NEUTRAL_GREY = "#64748B";
const BORDER_GREY = "#E2E8F0";
const BG = "#F8F9FA";
const SOFT = "#F1F5F9";
const ACCENT = "#1fb2aa";

const Q1_OPTIONS = [
  { value: "chua-hoc", label: "Chưa học / vừa mới học" },
  { value: "co-ban", label: "Biết cơ bản" },
  { value: "nam-vung", label: "Đã nắm vững cơ bản" },
];

const Q2_OPTIONS = [
  { value: "yeu", label: "Yếu" },
  { value: "trung-binh", label: "Trung bình" },
  { value: "tot", label: "Tốt" },
];

const Q1_LABEL = Object.fromEntries(Q1_OPTIONS.map((o) => [o.value, o.label]));
const Q2_LABEL = Object.fromEntries(Q2_OPTIONS.map((o) => [o.value, o.label]));

interface Module {
  id: string;
  name: string;
  type: string;
  duration: string;
}

interface Chunk {
  id: string;
  title: string;
  modules: Module[];
  resources: { id: string; name: string }[];
}

interface Phase {
  id: string;
  title: string;
  duration: string;
  chunks: Chunk[];
  purpose?: string[];
  overview?: string[];
}

interface AvailableMaterial {
  id: string;
  name: string;
  type: "Video" | "Tự luận";
  duration: string;
}

const AVAILABLE_MATERIALS: AvailableMaterial[] = [
  { id: "av1", name: "IELTS Task 2 – Opinion Essay", type: "Tự luận", duration: "30 phút" },
  { id: "av2", name: "IELTS Academic Writing Overview", type: "Video", duration: "15 phút" },
  { id: "av3", name: "Task 1 – Process Diagram Guide", type: "Tự luận", duration: "25 phút" },
  { id: "av4", name: "Từ vựng chủ đề Môi trường", type: "Video", duration: "20 phút" },
  { id: "av5", name: "Discuss Both Views – Template", type: "Tự luận", duration: "30 phút" },
  { id: "av6", name: "Band 9 Sample Essays Collection", type: "Video", duration: "45 phút" },
  { id: "av7", name: "Lỗi sai thường gặp – Task 2", type: "Tự luận", duration: "20 phút" },
  { id: "av8", name: "IELTS Writing Band Descriptors", type: "Video", duration: "10 phút" },
];

const SAMPLE_ESSAY = `The rapid growth of urban populations has led to increased traffic congestion and pollution in many cities worldwide. This essay will discuss the main causes of these problems and suggest possible solutions.

One major cause of traffic congestion is the increasing number of private vehicles. As incomes rise, more people can afford cars, leading to overcrowded roads. In addition, public transportation systems in many cities are underdeveloped, making private transport the preferred choice. This contributes not only to congestion but also to higher levels of air pollution.

Another contributing factor is poor urban planning. Many cities were not designed to accommodate such large populations, resulting in inefficient road networks and limited infrastructure. Consequently, traffic jams become more frequent, especially during peak hours.

To address these issues, governments should invest in improving public transportation systems, making them more accessible and efficient. Encouraging the use of bicycles and implementing car-free zones in city centers can also help reduce traffic. Furthermore, better urban planning is essential to ensure sustainable development in the long term.

In conclusion, traffic congestion and pollution are caused by a combination of increased vehicle usage and inadequate infrastructure. By promoting public transport and improving city planning, these problems can be effectively mitigated.`;

let _idCounter = 0;
const nid = (prefix = "id") => `${prefix}-${++_idCounter}`;

function makeChunk(title: string): Chunk {
  return {
    id: nid("chunk"),
    title,
    modules: [
      { id: nid("m"), name: "Tổng quan về IELTS Writing và Task 1", type: "Video", duration: "15 phút" },
      { id: nid("m"), name: "Luyện viết mô tả điểm dữ liệu", type: "Tự luận", duration: "30 phút" },
      { id: nid("m"), name: "Lý thuyết mô tả xu hướng", type: "Video", duration: "15 phút" },
      { id: nid("m"), name: "Quiz ôn tập mô tả xu hướng", type: "Mix", duration: "15 phút" },
    ],
    resources: [],
  };
}

const initialPhases: Phase[] = [
  {
    id: nid("phase"),
    title: "Lý thuyết IELTS căn bản",
    duration: "15h học · 5 chunk",
    chunks: [makeChunk("Chunk 1:"), makeChunk("Chunk 2:")],
    purpose: [
      "5.0 overall",
      "Nắm được kiến thức căn bản về yêu cầu của IELTS Writing, phân biệt các dạng bài và cách xử lý",
      "Các mẫu câu/kiến thức ngữ pháp và từ vựng phổ biến trong task 1 và task 2, theo từng dạng khác nhau",
    ],
    overview: [
      "Tổng quan Writing task 1, hướng dẫn viết Introduction & Overview",
      "Mô tả điểm dữ liệu và xu hướng (task 1 dynamic)",
      "Sắp xếp bố cục bài viết task 1 dynamic",
      "Task 1 static và multiple chart",
      "Tổng quan về task 2, cách lập luận PEEL (Advantage Disadvantage)",
      "Bố cục bài task 2 và cách tiếp cận Advantage Disadvantage",
      "Cách tiếp cận task 2 2-part question",
      "Cách tiếp cận Maps",
      "Cách tiếp cận task 2 Agree Disagree",
      "Cách tiếp cận task 2 Discuss both views",
      "Cách tiếp cận Process",
    ],
  },
  {
    id: nid("phase"),
    title: "Luyện tập",
    duration: "30h học · 10 chunk",
    chunks: [makeChunk("Chunk 1:")],
    purpose: [
      "6.5 overall",
      "Tối thiểu các lỗi sai 4 kỹ năng",
      "Có ngữ pháp và từ vựng đáp ứng được các dạng bài",
      "Không gặp rào cản về số từ và thời gian",
    ],
    overview: [
      "Sửa lỗi 4 tiêu chí",
      "Mở rộng từ vựng các chủ đề",
      "Luyện tập cải thiện tốc độ làm bài",
    ],
  },
  {
    id: nid("phase"),
    title: "Luyện đề",
    duration: "15h học · 5 chunk",
    chunks: [makeChunk("Chunk 1:")],
    purpose: [
      "6.5 overall",
      "Rèn luyện tâm lý thi thật, tăng độ ổn định trong điểm số",
    ],
    overview: ["Làm đề thi thử."],
  },
];

function formatDateDisplay(iso: string) {
  if (!iso) return "—";
  const [y, m, d] = iso.split("-");
  return `${d}/${m}/${y}`;
}

function ApDungTooltip({ students }: { students: string[] }) {
  const [show, setShow] = useState(false);
  const [pos, setPos] = useState({ top: 0, left: 0 });
  const ref = useRef<HTMLSpanElement>(null);

  const handleEnter = () => {
    if (ref.current) {
      const r = ref.current.getBoundingClientRect();
      setPos({ top: r.top - 8, left: r.left + r.width / 2 });
    }
    setShow(true);
  };

  return (
    <>
      <span
        ref={ref}
        onMouseEnter={handleEnter}
        onMouseLeave={() => setShow(false)}
        className="underline decoration-dotted cursor-help"
        style={{ color: PRIMARY }}
        data-testid="tooltip-apdung-students"
      >
        {students.length} học viên
      </span>
      {show &&
        createPortal(
          <div
            className="fixed z-[9999] max-w-[280px] text-xs text-white bg-gray-800 rounded-xl px-3 py-2 leading-relaxed pointer-events-none shadow-2xl"
            style={{
              top: pos.top,
              left: pos.left,
              transform: "translate(-50%, -100%)",
            }}
          >
            <p className="font-semibold mb-1">Danh sách học viên:</p>
            <ul className="space-y-0.5">
              {students.map((s) => (
                <li key={s}>• {s}</li>
              ))}
            </ul>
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

function HoursStepperInline({
  value,
  onChange,
}: {
  value: number;
  onChange: (v: number) => void;
}) {
  const inc = () => onChange(value >= 10 ? 1 : value + 1);
  const dec = () => onChange(value <= 1 ? 10 : value - 1);
  return (
    <div
      className="inline-flex items-center h-9 rounded-md border bg-white overflow-hidden"
      style={{ borderColor: BORDER_GREY }}
    >
      <button
        type="button"
        onClick={dec}
        className="h-full w-8 flex items-center justify-center hover:bg-gray-50"
        style={{ color: PRIMARY }}
      >
        <Minus className="h-3.5 w-3.5" />
      </button>
      <div
        className="px-3 min-w-[64px] text-center text-xs font-semibold border-x"
        style={{ borderColor: BORDER_GREY, color: PRIMARY }}
      >
        {value} tiếng
      </div>
      <button
        type="button"
        onClick={inc}
        className="h-full w-8 flex items-center justify-center hover:bg-gray-50"
        style={{ color: PRIMARY }}
      >
        <Plus className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}

function SimpleSelect({
  value,
  onChange,
  options,
  placeholder,
  width = 220,
}: {
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
  placeholder: string;
  width?: number;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node))
        setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open]);

  const current = options.find((o) => o.value === value);

  return (
    <div className="relative" ref={ref} style={{ width }}>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full h-9 rounded-md border bg-white px-3 pr-8 text-left text-xs flex items-center justify-between"
        style={{ borderColor: BORDER_GREY, color: current ? PRIMARY : NEUTRAL_GREY }}
      >
        <span className="truncate">{current?.label ?? placeholder}</span>
        <ChevronDown className="h-3.5 w-3.5 shrink-0" style={{ color: NEUTRAL_GREY }} />
      </button>
      {open && (
        <div
          className="absolute z-50 mt-1 w-full bg-white border rounded-md shadow-lg overflow-hidden max-h-60 overflow-y-auto"
          style={{ borderColor: BORDER_GREY }}
        >
          {options.map((o) => (
            <button
              key={o.value}
              type="button"
              onClick={() => {
                onChange(o.value);
                setOpen(false);
              }}
              className="w-full text-left px-3 py-2 text-xs hover:bg-gray-50"
              style={{ color: PRIMARY }}
            >
              {o.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function ProgressCard() {
  return (
    <div>
      <p
        className="text-xs font-semibold mb-2"
        style={{ color: NEUTRAL_GREY }}
      >
        Bạn đang ở module:
      </p>
      <div
        className="rounded-lg border p-4 bg-white"
        style={{ borderColor: "#C7D2E0" }}
      >
        <p className="text-sm font-bold mb-2" style={{ color: PRIMARY }}>
          Tổng quan về IELTS Writing và Task 1 (15p)
        </p>
        <div className="flex items-center justify-between mb-1">
          <span className="text-xs" style={{ color: NEUTRAL_GREY }}>
            Bạn đã hoàn thành:
          </span>
          <span className="text-xs font-bold" style={{ color: PRIMARY }}>
            60%
          </span>
        </div>
        <div className="relative h-2 rounded-full bg-gray-200 overflow-hidden mb-3">
          <div
            className="h-full rounded-full"
            style={{ width: "60%", backgroundColor: ACCENT }}
          />
        </div>
        <div className="flex justify-end">
          <button
            type="button"
            className="text-xs font-semibold rounded-md border px-3 py-1.5 hover:bg-gray-50 transition-colors"
            style={{ borderColor: BORDER_GREY, color: PRIMARY }}
            data-testid="button-continue-module"
          >
            Tiếp tục
          </button>
        </div>
      </div>
    </div>
  );
}

function TaiLieuCoSanModal({
  onClose,
  onSelect,
}: {
  onClose: () => void;
  onSelect: (mat: AvailableMaterial) => void;
}) {
  const [preview, setPreview] = useState<AvailableMaterial | null>(null);

  return createPortal(
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center"
      style={{ background: "rgba(15,23,42,0.55)" }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl flex overflow-hidden"
        style={{ width: "min(960px, 95vw)", height: "min(580px, 90vh)" }}
      >
        {/* Left – material list */}
        <div
          className="flex flex-col overflow-hidden"
          style={{ width: 340, borderRight: `1px solid ${BORDER_GREY}` }}
        >
          <div
            className="px-5 py-4 border-b font-bold text-sm shrink-0"
            style={{ color: PRIMARY, borderColor: BORDER_GREY }}
          >
            Tài liệu có sẵn
          </div>
          <div className="overflow-y-auto flex-1">
            {AVAILABLE_MATERIALS.map((mat) => (
              <div
                key={mat.id}
                className="flex items-center justify-between gap-3 px-5 py-3 border-b hover:bg-slate-50"
                style={{ borderColor: BORDER_GREY }}
              >
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold leading-snug truncate" style={{ color: PRIMARY }}>
                    {mat.name}
                  </p>
                  <p className="text-xs mt-0.5" style={{ color: NEUTRAL_GREY }}>
                    {mat.type} · {mat.duration}
                  </p>
                </div>
                <div className="flex flex-col gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => { onSelect(mat); onClose(); }}
                    className="text-xs font-semibold rounded-md border px-3 py-1 hover:bg-[#183A68] hover:text-white transition-colors"
                    style={{ borderColor: PRIMARY, color: PRIMARY }}
                  >
                    Dùng
                  </button>
                  <button
                    type="button"
                    onClick={() => setPreview(mat)}
                    className="text-xs font-semibold rounded-md border px-3 py-1 hover:bg-slate-50 transition-colors"
                    style={{ borderColor: BORDER_GREY, color: NEUTRAL_GREY }}
                  >
                    Xem trước
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right – preview panel */}
        <div className="flex-1 flex flex-col overflow-hidden">
          <div
            className="px-6 py-4 border-b flex items-center justify-between shrink-0"
            style={{ borderColor: BORDER_GREY }}
          >
            <span className="font-bold text-sm" style={{ color: PRIMARY }}>
              {preview ? preview.name : "Xem trước tài liệu"}
            </span>
            <button
              type="button"
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6">
            {!preview ? (
              <div className="h-full flex items-center justify-center">
                <p className="text-sm italic" style={{ color: NEUTRAL_GREY }}>
                  Chọn "Xem trước" để xem nội dung tài liệu
                </p>
              </div>
            ) : preview.type === "Video" ? (
              <div className="space-y-4">
                <div
                  className="relative rounded-xl overflow-hidden flex items-center justify-center"
                  style={{ background: "#0f172a", aspectRatio: "16/9" }}
                >
                  <div className="absolute inset-0 opacity-20"
                    style={{
                      background: "linear-gradient(135deg, #183A68 0%, #1fb2aa 100%)",
                    }}
                  />
                  <div className="relative z-10 flex flex-col items-center gap-3">
                    <div
                      className="flex items-center justify-center rounded-full"
                      style={{ width: 64, height: 64, background: "rgba(255,255,255,0.15)" }}
                    >
                      <div
                        className="ml-1"
                        style={{
                          width: 0,
                          height: 0,
                          borderTop: "14px solid transparent",
                          borderBottom: "14px solid transparent",
                          borderLeft: "22px solid white",
                        }}
                      />
                    </div>
                    <p className="text-white text-sm font-semibold">{preview.name}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span
                    className="text-xs font-semibold rounded-full px-3 py-1"
                    style={{ background: "#dbeafe", color: "#1d4ed8" }}
                  >
                    Video
                  </span>
                  <span className="text-xs" style={{ color: NEUTRAL_GREY }}>
                    Nhấn play để xem nội dung video
                  </span>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center gap-3 mb-2">
                  <span
                    className="text-xs font-semibold rounded-full px-3 py-1"
                    style={{ background: "#f0fdf4", color: "#15803d" }}
                  >
                    Tự luận
                  </span>
                </div>
                <div
                  className="rounded-lg border p-5"
                  style={{ borderColor: BORDER_GREY, background: SOFT }}
                >
                  {SAMPLE_ESSAY.split("\n\n").map((para, i) => (
                    <p
                      key={i}
                      className="text-sm leading-relaxed mb-4 last:mb-0"
                      style={{ color: "#1e293b" }}
                    >
                      {para}
                    </p>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}

function ChunkCard({
  chunk,
  editMode,
  active,
  onDeleteModule,
  onAddResource,
  onAddAvailableMaterial,
  onRemoveResource,
}: {
  chunk: Chunk;
  editMode: boolean;
  active?: boolean;
  onDeleteModule: (moduleId: string) => void;
  onAddResource: (file: File) => void;
  onAddAvailableMaterial: (mat: AvailableMaterial) => void;
  onRemoveResource: (rid: string) => void;
}) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [showAddDropdown, setShowAddDropdown] = useState(false);
  const [showMaterialModal, setShowMaterialModal] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!showAddDropdown) return;
    const handle = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setShowAddDropdown(false);
      }
    };
    document.addEventListener("mousedown", handle);
    return () => document.removeEventListener("mousedown", handle);
  }, [showAddDropdown]);

  return (
    <div
      className="rounded-xl border bg-white p-5 transition-shadow duration-200"
      style={{
        borderColor: active ? "rgba(254,200,75,0.65)" : BORDER_GREY,
        boxShadow: active
          ? "0 0 0 1.5px rgba(254,200,75,0.50), 0 6px 16px -6px rgba(254,200,75,0.22)"
          : "0 1px 2px rgba(15,23,42,0.04)",
      }}
    >
      <p className="text-sm font-bold mb-3" style={{ color: PRIMARY }}>
        {chunk.title}
      </p>
      <div
        className={`grid gap-5 ${editMode ? "grid-cols-1" : "grid-cols-1 md:grid-cols-2"}`}
      >
        <div>
          <p
            className="text-xs font-semibold mb-2"
            style={{ color: NEUTRAL_GREY }}
          >
            Module:
          </p>
          <div className="space-y-3">
            {chunk.modules.map((m) => (
              <div
                key={m.id}
                className="flex items-start justify-between gap-3 group"
                data-testid={`module-row-${m.id}`}
              >
                <div className="min-w-0 flex-1">
                  <p
                    className="text-sm font-semibold cursor-pointer hover:underline"
                    style={{ color: PRIMARY }}
                  >
                    {m.name}
                  </p>
                  <p className="text-xs" style={{ color: NEUTRAL_GREY }}>
                    {m.type} · {m.duration}
                  </p>
                </div>
                {editMode && (
                  <button
                    type="button"
                    onClick={() => onDeleteModule(m.id)}
                    className="shrink-0 text-gray-400 hover:text-red-500 transition-colors mt-0.5"
                    aria-label="Xoá"
                    data-testid={`button-delete-module-${m.id}`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                )}
              </div>
            ))}

            {editMode &&
              chunk.resources.map((r) => (
                <div
                  key={r.id}
                  className="flex items-start justify-between gap-3"
                >
                  <p
                    className="text-sm italic flex-1 min-w-0 truncate"
                    style={{ color: PRIMARY }}
                  >
                    📎 {r.name}
                  </p>
                  <button
                    type="button"
                    onClick={() => onRemoveResource(r.id)}
                    className="shrink-0 text-gray-400 hover:text-red-500 transition-colors mt-0.5"
                    aria-label="Xoá tài liệu"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}

            {editMode && (
              <>
                <input
                  ref={fileInputRef}
                  type="file"
                  className="hidden"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) onAddResource(f);
                    e.target.value = "";
                  }}
                  data-testid={`input-file-${chunk.id}`}
                />
                <div className="relative pt-1" ref={dropdownRef}>
                  <button
                    type="button"
                    onClick={() => setShowAddDropdown((v) => !v)}
                    className="flex items-center gap-2 text-xs font-semibold hover:underline"
                    style={{ color: PRIMARY }}
                    data-testid={`button-add-resource-${chunk.id}`}
                  >
                    <Upload className="h-3.5 w-3.5" />
                    Thêm tài liệu học tập
                    <ChevronDown className="h-3 w-3" />
                  </button>
                  {showAddDropdown && (
                    <div
                      className="absolute left-0 top-full mt-1 z-50 bg-white rounded-lg shadow-lg border overflow-hidden"
                      style={{ borderColor: BORDER_GREY, minWidth: 180 }}
                    >
                      <button
                        type="button"
                        className="w-full text-left px-4 py-2.5 text-xs font-medium hover:bg-slate-50 transition-colors flex items-center gap-2"
                        style={{ color: PRIMARY }}
                        onClick={() => {
                          setShowAddDropdown(false);
                          fileInputRef.current?.click();
                        }}
                      >
                        <Upload className="h-3.5 w-3.5 shrink-0" />
                        Từ máy tôi
                      </button>
                      <button
                        type="button"
                        className="w-full text-left px-4 py-2.5 text-xs font-medium hover:bg-slate-50 transition-colors border-t flex items-center gap-2"
                        style={{ color: PRIMARY, borderColor: BORDER_GREY }}
                        onClick={() => {
                          setShowAddDropdown(false);
                          setShowMaterialModal(true);
                        }}
                      >
                        <ChevronDown className="h-3.5 w-3.5 shrink-0 rotate-[-90deg]" />
                        Tài liệu có sẵn
                      </button>
                    </div>
                  )}
                </div>
                {showMaterialModal && (
                  <TaiLieuCoSanModal
                    onClose={() => setShowMaterialModal(false)}
                    onSelect={(mat) => onAddAvailableMaterial(mat)}
                  />
                )}
              </>
            )}
          </div>
        </div>

        {!editMode && <ProgressCard />}
      </div>
    </div>
  );
}

function PhaseSection({
  phase,
  index,
  open,
  onToggle,
  editMode,
  active,
  purposeDraft,
  overviewDraft,
  onPurposeChange,
  onOverviewChange,
  onDeleteModule,
  onAddResource,
  onAddAvailableMaterial,
  onRemoveResource,
  scrollRef,
}: {
  phase: Phase;
  index: number;
  open: boolean;
  onToggle: () => void;
  editMode: boolean;
  active: boolean;
  purposeDraft: string;
  overviewDraft: string;
  onPurposeChange: (v: string) => void;
  onOverviewChange: (v: string) => void;
  onDeleteModule: (chunkId: string, moduleId: string) => void;
  onAddResource: (chunkId: string, file: File) => void;
  onAddAvailableMaterial: (chunkId: string, mat: AvailableMaterial) => void;
  onRemoveResource: (chunkId: string, rid: string) => void;
  scrollRef: (el: HTMLDivElement | null) => void;
}) {
  return (
    <div
      className={`space-y-3 scroll-mt-6 transition-all duration-200 ${active ? "-translate-y-0.5" : ""}`}
      ref={scrollRef}
      data-phase-index={index}
    >
      <div
        className="w-full rounded-lg border bg-white px-5 py-4 transition-shadow duration-200"
        style={{
          borderColor: active ? "rgba(254,200,75,0.65)" : BORDER_GREY,
          boxShadow: active
            ? "0 0 0 1.5px rgba(254,200,75,0.50), 0 6px 16px -6px rgba(254,200,75,0.22)"
            : "0 1px 2px rgba(15,23,42,0.04)",
        }}
      >
        <div className="flex items-center justify-between">
          <span className="text-base font-bold" style={{ color: PRIMARY }}>
            Phase {index + 1}: {phase.title}
          </span>
          <button
            type="button"
            onClick={onToggle}
            className="text-xs font-semibold hover:underline"
            style={{ color: PRIMARY }}
            data-testid={`button-phase-toggle-${index}`}
          >
            {open ? "Ẩn" : "Xem chi tiết"}
          </button>
        </div>

        {open && (
          <div
            className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 pt-4 mt-3 border-t"
            style={{ borderColor: BORDER_GREY }}
          >
            <div>
              <p
                className="text-xs font-bold mb-2"
                style={{ color: PRIMARY }}
              >
                Mục đích
              </p>
              {editMode ? (
                <textarea
                  value={purposeDraft}
                  onChange={(e) => onPurposeChange(e.target.value)}
                  rows={8}
                  className="w-full rounded-md border px-3 py-2 text-xs leading-relaxed bg-white focus:outline-none focus:ring-1 focus:ring-[#183A68] resize-y"
                  style={{ borderColor: BORDER_GREY, color: NEUTRAL_GREY }}
                  placeholder={"- Mục tiêu 1\n- Mục tiêu 2"}
                  data-testid={`textarea-purpose-${index}`}
                />
              ) : phase.purpose && phase.purpose.length > 0 ? (
                <ul
                  className="space-y-1.5 text-xs leading-relaxed"
                  style={{ color: NEUTRAL_GREY }}
                >
                  {phase.purpose.map((p, i) => (
                    <li key={i} className="flex gap-2">
                      <span className="shrink-0">•</span>
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-xs italic" style={{ color: NEUTRAL_GREY }}>
                  —
                </p>
              )}
            </div>
            <div>
              <p
                className="text-xs font-bold mb-2"
                style={{ color: PRIMARY }}
              >
                Tổng quan nội dung
              </p>
              {editMode ? (
                <textarea
                  value={overviewDraft}
                  onChange={(e) => onOverviewChange(e.target.value)}
                  rows={8}
                  className="w-full rounded-md border px-3 py-2 text-xs leading-relaxed bg-white focus:outline-none focus:ring-1 focus:ring-[#183A68] resize-y"
                  style={{ borderColor: BORDER_GREY, color: NEUTRAL_GREY }}
                  placeholder={"- Nội dung 1\n- Nội dung 2"}
                  data-testid={`textarea-overview-${index}`}
                />
              ) : phase.overview && phase.overview.length > 0 ? (
                <ul
                  className="space-y-1.5 text-xs leading-relaxed"
                  style={{ color: NEUTRAL_GREY }}
                >
                  {phase.overview.map((o, i) => (
                    <li key={i} className="flex gap-2">
                      <span className="shrink-0">•</span>
                      <span>{o}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-xs italic" style={{ color: NEUTRAL_GREY }}>
                  —
                </p>
              )}
            </div>
          </div>
        )}
      </div>

      {open && (
        <div className="space-y-3">
          {phase.chunks.map((c) => (
            <ChunkCard
              key={c.id}
              chunk={c}
              editMode={editMode}
              active={active}
              onDeleteModule={(mid) => onDeleteModule(c.id, mid)}
              onAddResource={(f) => onAddResource(c.id, f)}
              onAddAvailableMaterial={(mat) => onAddAvailableMaterial(c.id, mat)}
              onRemoveResource={(rid) => onRemoveResource(c.id, rid)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function SuccessPopup({
  open,
  onClose,
}: {
  open: boolean;
  onClose: (dontShowAgain: boolean) => void;
}) {
  const [dontShow, setDontShow] = useState(false);

  useEffect(() => {
    if (open) setDontShow(false);
  }, [open]);

  if (!open) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[10000] flex items-center justify-center p-4"
      style={{ backgroundColor: "rgba(15,23,42,0.55)" }}
      data-testid="popup-roadmap-success"
    >
      <div className="bg-white rounded-2xl shadow-2xl max-w-[440px] w-full p-7">
        <p
          className="text-sm leading-relaxed text-center"
          style={{ color: PRIMARY }}
        >
          Đã tạo roadmap thành công. Bạn có thể xem lại hoặc điều chỉnh roadmap
          tại trang thông tin lớp hoặc Progress Tracking của học viên
        </p>
        <label className="flex items-center gap-2 mt-5 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={dontShow}
            onChange={(e) => setDontShow(e.target.checked)}
            className="w-4 h-4 accent-[#183A68] cursor-pointer"
            data-testid="checkbox-dont-show-again"
          />
          <span className="text-xs" style={{ color: NEUTRAL_GREY }}>
            Không hiển thị lại thông báo này
          </span>
        </label>
        <div className="flex justify-end mt-5">
          <Button
            onClick={() => onClose(dontShow)}
            className="h-10 rounded-lg font-bold text-white px-6"
            style={{ backgroundColor: PRIMARY }}
            data-testid="button-popup-understood"
          >
            Đã hiểu
          </Button>
        </div>
      </div>
    </div>,
    document.body,
  );
}

export default function Roadmap() {
  const [payload, setPayload] = useState<RoadmapPayload | null>(null);
  const [openPhases, setOpenPhases] = useState<Record<number, boolean>>({});
  const [editMode, setEditMode] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [phases, setPhases] = useState<Phase[]>(initialPhases);
  const [activePhase, setActivePhase] = useState(0);
  const [phasesSnapshot, setPhasesSnapshot] = useState<Phase[] | null>(null);
  const [purposeDrafts, setPurposeDrafts] = useState<Record<string, string>>({});
  const [overviewDrafts, setOverviewDrafts] = useState<Record<string, string>>({});

  const arrToText = (arr?: string[]) =>
    (arr ?? []).map((s) => `- ${s}`).join("\n");

  const textToArr = (txt: string) =>
    txt
      .split(/\r?\n/)
      .map((l) => l.trim().replace(/^-\s*/, ""))
      .filter((l) => l.length > 0);

  // Edit-mode draft for "Thông tin"
  const [draftQ1, setDraftQ1] = useState("");
  const [draftQ2, setDraftQ2] = useState("");
  const [draftQ3, setDraftQ3] = useState("");
  const [draftQ4, setDraftQ4] = useState(1);
  const [draftScope, setDraftScope] = useState<"lop" | "ca-nhan">("lop");
  const [draftClass, setDraftClass] = useState("");
  const [draftStudents, setDraftStudents] = useState<string[]>([]);
  const [studentInput, setStudentInput] = useState("");
  const [showStudentSuggestions, setShowStudentSuggestions] = useState(false);
  const [classDropdownOpen, setClassDropdownOpen] = useState(false);
  const classDropdownRef = useRef<HTMLDivElement>(null);

  const phaseRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem("roadmapPayload");
      if (raw) setPayload(JSON.parse(raw));
      const flag = sessionStorage.getItem("roadmapShowSuccess");
      const dontShow = localStorage.getItem("roadmapHideSuccess") === "1";
      if (flag === "1" && !dontShow) setShowSuccess(true);
      sessionStorage.removeItem("roadmapShowSuccess");
    } catch {}
  }, []);

  useEffect(() => {
    if (!classDropdownOpen) return;
    const handler = (e: MouseEvent) => {
      if (
        classDropdownRef.current &&
        !classDropdownRef.current.contains(e.target as Node)
      ) {
        setClassDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [classDropdownOpen]);

  const todayStr = useMemo(() => new Date().toISOString().slice(0, 10), []);

  const todayDisplay = useMemo(() => {
    const d = new Date();
    return `${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}`;
  }, []);

  const totalDurationDisplay =
    "60h học (tương đương khoảng 5 tháng học 3h/tuần)";

  const togglePhase = (i: number) =>
    setOpenPhases((prev) => ({ ...prev, [i]: !prev[i] }));

  const scrollToPhase = (i: number) => {
    setOpenPhases((prev) => ({ ...prev, [i]: true }));
    setActivePhase(i);
    setTimeout(() => {
      phaseRefs.current[i]?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 60);
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort(
            (a, b) =>
              (b.intersectionRatio ?? 0) - (a.intersectionRatio ?? 0),
          );
        if (visible.length > 0) {
          const idx = Number(
            visible[0].target.getAttribute("data-phase-index"),
          );
          if (!Number.isNaN(idx)) setActivePhase(idx);
        }
      },
      {
        rootMargin: "-20% 0px -55% 0px",
        threshold: [0, 0.1, 0.25, 0.5],
      },
    );
    phaseRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, [phases]);

  const handleEnterEdit = () => {
    setDraftQ1(payload?.q1 ?? "");
    setDraftQ2(payload?.q2 ?? "");
    setDraftQ3(payload?.examDate ?? "");
    setDraftQ4(payload?.hoursPerWeek ?? 1);
    setDraftScope(payload?.scope ?? "lop");
    setDraftClass(payload?.className ?? "");
    setDraftStudents(payload?.studentNames ?? []);
    setStudentInput("");
    const pDraft: Record<string, string> = {};
    const oDraft: Record<string, string> = {};
    phases.forEach((p) => {
      pDraft[p.id] = arrToText(p.purpose);
      oDraft[p.id] = arrToText(p.overview);
    });
    setPurposeDrafts(pDraft);
    setOverviewDrafts(oDraft);
    setPhasesSnapshot(phases);
    setEditMode(true);
  };

  const handleSaveEdit = () => {
    const updated: RoadmapPayload = {
      q1: draftQ1,
      q2: draftQ2,
      examDate: draftQ3,
      hoursPerWeek: draftQ4,
      scope: draftScope,
      className: draftScope === "lop" ? draftClass : undefined,
      studentNames: draftScope === "ca-nhan" ? draftStudents : undefined,
    };
    setPayload(updated);
    try {
      sessionStorage.setItem("roadmapPayload", JSON.stringify(updated));
    } catch {}
    setPhases((prev) =>
      prev.map((p) => ({
        ...p,
        purpose: textToArr(purposeDrafts[p.id] ?? ""),
        overview: textToArr(overviewDrafts[p.id] ?? ""),
      })),
    );
    setPhasesSnapshot(null);
    setEditMode(false);
  };

  const handleCancelEdit = () => {
    if (phasesSnapshot) setPhases(phasesSnapshot);
    setPhasesSnapshot(null);
    setEditMode(false);
  };

  const deleteModule = (chunkId: string, moduleId: string) => {
    setPhases((prev) =>
      prev.map((p) => ({
        ...p,
        chunks: p.chunks.map((c) =>
          c.id === chunkId
            ? { ...c, modules: c.modules.filter((m) => m.id !== moduleId) }
            : c,
        ),
      })),
    );
  };

  const addResource = (chunkId: string, file: File) => {
    setPhases((prev) =>
      prev.map((p) => ({
        ...p,
        chunks: p.chunks.map((c) =>
          c.id === chunkId
            ? {
                ...c,
                resources: [
                  ...c.resources,
                  { id: nid("res"), name: file.name },
                ],
              }
            : c,
        ),
      })),
    );
  };

  const addAvailableMaterial = (chunkId: string, mat: AvailableMaterial) => {
    setPhases((prev) =>
      prev.map((p) => ({
        ...p,
        chunks: p.chunks.map((c) =>
          c.id === chunkId
            ? {
                ...c,
                modules: [
                  ...c.modules,
                  {
                    id: nid("mod"),
                    name: mat.name,
                    type: mat.type,
                    duration: mat.duration,
                  },
                ],
              }
            : c,
        ),
      })),
    );
  };

  const removeResource = (chunkId: string, rid: string) => {
    setPhases((prev) =>
      prev.map((p) => ({
        ...p,
        chunks: p.chunks.map((c) =>
          c.id === chunkId
            ? { ...c, resources: c.resources.filter((r) => r.id !== rid) }
            : c,
        ),
      })),
    );
  };

  const handleSuccessClose = (dontShowAgain: boolean) => {
    if (dontShowAgain) {
      try {
        localStorage.setItem("roadmapHideSuccess", "1");
      } catch {}
    }
    setShowSuccess(false);
  };

  const filteredStudentSuggestions = useMemo(
    () =>
      STUDENT_OPTIONS.filter(
        (s) =>
          s.toLowerCase().includes(studentInput.trim().toLowerCase()) &&
          !draftStudents.includes(s),
      ),
    [studentInput, draftStudents],
  );

  // ---- "Áp dụng" rendering ----
  const renderApDung = () => {
    if (!payload) {
      return <span style={{ color: NEUTRAL_GREY }}>—</span>;
    }
    if (payload.scope === "lop") {
      return (
        <span style={{ color: NEUTRAL_GREY }}>
          Áp dụng cho các học viên {payload.className ?? ""}
        </span>
      );
    }
    const list = payload.studentNames ?? [];
    return (
      <span style={{ color: NEUTRAL_GREY }}>
        Áp dụng cho <ApDungTooltip students={list} />
      </span>
    );
  };

  return (
    <div
      className="min-h-screen w-full"
      style={{ backgroundColor: "#eaf2fd" }}
    >
      <SuccessPopup open={showSuccess} onClose={handleSuccessClose} />

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-6">
        {/* Page header - full width, outside the flex */}
        <div className="flex items-center justify-between mb-5">
          <h1
            className="text-3xl md:text-4xl font-extrabold tracking-tight"
            style={{ color: PRIMARY }}
          >
            Roadmap
          </h1>
          {editMode ? (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCancelEdit}
                className="inline-flex items-center gap-1 text-sm font-semibold rounded-md px-3 py-1.5 border bg-white hover:bg-gray-50"
                style={{ borderColor: BORDER_GREY, color: NEUTRAL_GREY }}
                data-testid="button-cancel-edit"
              >
                <X className="h-3.5 w-3.5" />
                Huỷ
              </button>
              <button
                type="button"
                onClick={handleSaveEdit}
                className="inline-flex items-center gap-1 text-sm font-semibold rounded-md px-3 py-1.5 text-white"
                style={{ backgroundColor: PRIMARY }}
                data-testid="button-save-edit-top"
              >
                <Check className="h-3.5 w-3.5" />
                Lưu
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={handleEnterEdit}
              className="inline-flex items-center gap-1 text-sm font-semibold hover:underline"
              style={{ color: PRIMARY }}
              data-testid="button-edit-roadmap-top"
            >
              <Pencil className="h-3.5 w-3.5" />
              Chỉnh sửa
            </button>
          )}
        </div>

        <div className="flex gap-5 items-start">
          {/* Sidebar - sticky, aligned with Áp dụng */}
          <aside
            className="w-[300px] shrink-0 rounded-xl border bg-white p-4 sticky top-6"
            style={{ borderColor: BORDER_GREY }}
          >
            <button
              type="button"
              onClick={() => window.history.back()}
              className="inline-flex items-center gap-1 text-xs font-semibold mb-4 hover:underline"
              style={{ color: PRIMARY }}
              data-testid="button-roadmap-back"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Trở lại
            </button>

            <h2 className="text-sm font-bold mb-1" style={{ color: PRIMARY }}>
              Lộ trình luyện IELTS Writing
            </h2>
            <p
              className="text-xs leading-relaxed mb-4"
              style={{ color: NEUTRAL_GREY }}
            >
              Thời lượng: {totalDurationDisplay}
            </p>

            <p className="text-xs font-bold mb-2" style={{ color: PRIMARY }}>
              Nội dung lộ trình:
            </p>

            <div className="space-y-2">
              {phases.map((p, i) => {
                const isActive = activePhase === i;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => scrollToPhase(i)}
                    className="w-full text-left rounded-lg border px-3 py-2 hover:shadow-sm transition-all"
                    style={{
                      borderColor: isActive ? "#fec84b" : BORDER_GREY,
                      backgroundColor: isActive ? "#fffaeb" : "white",
                    }}
                    data-testid={`sidebar-phase-${i}`}
                  >
                    <p
                      className="text-xs font-bold"
                      style={{ color: PRIMARY }}
                    >
                      Phase {i + 1}: {p.title}
                    </p>
                    <p
                      className="text-[11px] mt-0.5"
                      style={{ color: NEUTRAL_GREY }}
                    >
                      {p.duration}
                    </p>
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Main */}
          <main className="flex-1 min-w-0">
            {/* Áp dụng card */}
            <div
              className="rounded-xl border bg-white p-4 mb-6"
              style={{ borderColor: BORDER_GREY }}
            >
              <div
                className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b"
                style={{ borderColor: BORDER_GREY }}
              >
                {editMode ? (
                  <div className="space-y-3 w-full">
                    <p className="text-sm">
                      <span className="font-semibold" style={{ color: PRIMARY }}>
                        Áp dụng:
                      </span>
                    </p>
                    <div className="flex items-center gap-4 flex-wrap">
                      <label className="flex items-center gap-2 cursor-pointer select-none w-24">
                        <input
                          type="radio"
                          name="edit-scope"
                          checked={draftScope === "lop"}
                          onChange={() => setDraftScope("lop")}
                          className="w-4 h-4 accent-[#183A68] cursor-pointer"
                          data-testid="edit-radio-scope-class"
                        />
                        <span
                          className="text-sm"
                          style={{ color: NEUTRAL_GREY }}
                        >
                          Lớp
                        </span>
                      </label>
                      <div
                        className="relative"
                        style={{ width: 220 }}
                        ref={classDropdownRef}
                      >
                        <button
                          type="button"
                          disabled={draftScope !== "lop"}
                          onClick={() => setClassDropdownOpen((o) => !o)}
                          className="w-full h-9 rounded-md border bg-white px-3 pr-8 text-left text-xs flex items-center justify-between disabled:opacity-50 disabled:cursor-not-allowed"
                          style={{
                            borderColor: BORDER_GREY,
                            color: draftClass ? PRIMARY : NEUTRAL_GREY,
                          }}
                          data-testid="edit-dropdown-class"
                        >
                          <span className="truncate">
                            {draftClass || "Lớp"}
                          </span>
                          <ChevronDown
                            className="h-3.5 w-3.5 shrink-0"
                            style={{ color: NEUTRAL_GREY }}
                          />
                        </button>
                        {classDropdownOpen && draftScope === "lop" && (
                          <div
                            className="absolute z-50 mt-1 w-full bg-white border rounded-md shadow-lg overflow-hidden"
                            style={{ borderColor: BORDER_GREY }}
                          >
                            {CLASS_OPTIONS.map((c) => (
                              <button
                                key={c}
                                type="button"
                                onClick={() => {
                                  setDraftClass(c);
                                  setClassDropdownOpen(false);
                                }}
                                className="w-full text-left px-3 py-2 text-xs hover:bg-gray-50"
                                style={{ color: PRIMARY }}
                              >
                                {c}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="flex items-start gap-4 flex-wrap">
                      <label className="flex items-center gap-2 cursor-pointer select-none w-24 shrink-0 pt-2">
                        <input
                          type="radio"
                          name="edit-scope"
                          checked={draftScope === "ca-nhan"}
                          onChange={() => setDraftScope("ca-nhan")}
                          className="w-4 h-4 accent-[#183A68] cursor-pointer"
                          data-testid="edit-radio-scope-personal"
                        />
                        <span
                          className="text-sm"
                          style={{ color: NEUTRAL_GREY }}
                        >
                          Cá nhân
                        </span>
                      </label>
                      <div className="flex-1 min-w-0" style={{ maxWidth: 360 }}>
                        <StudentMultiSelect
                          disabled={draftScope !== "ca-nhan"}
                          input={studentInput}
                          setInput={setStudentInput}
                          showSuggestions={showStudentSuggestions}
                          setShowSuggestions={setShowStudentSuggestions}
                          suggestions={filteredStudentSuggestions}
                          selected={draftStudents}
                          onAdd={(s) => {
                            setDraftStudents((prev) =>
                              prev.includes(s) ? prev : [...prev, s],
                            );
                            setStudentInput("");
                            setShowStudentSuggestions(false);
                          }}
                          onRemove={(s) =>
                            setDraftStudents((prev) =>
                              prev.filter((x) => x !== s),
                            )
                          }
                        />
                      </div>
                    </div>
                  </div>
                ) : (
                  <>
                    <p className="text-sm">
                      <span className="font-semibold" style={{ color: PRIMARY }}>
                        Áp dụng:
                      </span>{" "}
                      {renderApDung()}
                    </p>
                    <p className="text-sm">
                      <span className="font-semibold" style={{ color: PRIMARY }}>
                        Ngày tạo:
                      </span>{" "}
                      <span style={{ color: NEUTRAL_GREY }}>
                        {todayDisplay}
                      </span>
                    </p>
                  </>
                )}
              </div>

              <p
                className="text-sm font-bold mt-3 mb-3"
                style={{ color: PRIMARY }}
              >
                Thông tin
              </p>

              {editMode ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-3 text-sm">
                  <div className="flex items-center gap-3">
                    <span
                      className="font-semibold w-32 shrink-0"
                      style={{ color: PRIMARY }}
                    >
                      Kiến thức IELTS:
                    </span>
                    <SimpleSelect
                      value={draftQ1}
                      onChange={setDraftQ1}
                      options={Q1_OPTIONS}
                      placeholder="Chọn..."
                      width={260}
                    />
                  </div>
                  <div className="flex items-center gap-3">
                    <span
                      className="font-semibold w-32 shrink-0"
                      style={{ color: PRIMARY }}
                    >
                      Nền tảng:
                    </span>
                    <SimpleSelect
                      value={draftQ2}
                      onChange={setDraftQ2}
                      options={Q2_OPTIONS}
                      placeholder="Chọn..."
                      width={180}
                    />
                  </div>
                  <div className="flex items-center gap-3">
                    <span
                      className="font-semibold w-32 shrink-0"
                      style={{ color: PRIMARY }}
                    >
                      Ngày thi:
                    </span>
                    <div className="relative" style={{ width: 180 }}>
                      <input
                        type="date"
                        value={draftQ3}
                        min={todayStr}
                        onChange={(e) => setDraftQ3(e.target.value)}
                        className="w-full h-9 rounded-md border px-3 pr-8 text-xs bg-white focus:outline-none focus:ring-1 focus:ring-[#183A68]"
                        style={{ borderColor: BORDER_GREY, color: PRIMARY }}
                        data-testid="edit-input-date"
                      />
                      <CalendarIcon
                        className="absolute right-2 top-1/2 -translate-y-1/2 h-3.5 w-3.5 pointer-events-none"
                        style={{ color: NEUTRAL_GREY }}
                      />
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span
                      className="font-semibold w-32 shrink-0"
                      style={{ color: PRIMARY }}
                    >
                      Thời gian học:
                    </span>
                    <HoursStepperInline value={draftQ4} onChange={setDraftQ4} />
                  </div>
                </div>
              ) : (
                <div className="flex flex-wrap items-center gap-x-8 gap-y-2 text-sm">
                  <div className="flex items-baseline gap-1.5">
                    <span className="font-semibold" style={{ color: PRIMARY }}>
                      Kiến thức IELTS:
                    </span>
                    <span style={{ color: NEUTRAL_GREY }}>
                      {payload && payload.q1 ? Q1_LABEL[payload.q1] : "—"}
                    </span>
                  </div>
                  <div className="flex items-baseline gap-1.5">
                    <span className="font-semibold" style={{ color: PRIMARY }}>
                      Nền tảng:
                    </span>
                    <span style={{ color: NEUTRAL_GREY }}>
                      {payload && payload.q2 ? Q2_LABEL[payload.q2] : "—"}
                    </span>
                  </div>
                  <div className="flex items-baseline gap-1.5">
                    <span className="font-semibold" style={{ color: PRIMARY }}>
                      Ngày thi:
                    </span>
                    <span style={{ color: NEUTRAL_GREY }}>
                      {payload ? formatDateDisplay(payload.examDate) : "—"}
                    </span>
                  </div>
                  <div className="flex items-baseline gap-1.5">
                    <span className="font-semibold" style={{ color: PRIMARY }}>
                      Thời gian học:
                    </span>
                    <span style={{ color: NEUTRAL_GREY }}>
                      {payload ? `${payload.hoursPerWeek} tiếng/tuần` : "—"}
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Phases */}
            <div className="space-y-6">
              {phases.map((p, i) => (
                <PhaseSection
                  key={p.id}
                  phase={p}
                  index={i}
                  open={openPhases[i] ?? false}
                  onToggle={() => togglePhase(i)}
                  editMode={editMode}
                  active={activePhase === i}
                  purposeDraft={purposeDrafts[p.id] ?? ""}
                  overviewDraft={overviewDrafts[p.id] ?? ""}
                  onPurposeChange={(v) =>
                    setPurposeDrafts((prev) => ({ ...prev, [p.id]: v }))
                  }
                  onOverviewChange={(v) =>
                    setOverviewDrafts((prev) => ({ ...prev, [p.id]: v }))
                  }
                  onDeleteModule={deleteModule}
                  onAddResource={addResource}
                  onAddAvailableMaterial={addAvailableMaterial}
                  onRemoveResource={removeResource}
                  scrollRef={(el) => (phaseRefs.current[i] = el)}
                />
              ))}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
