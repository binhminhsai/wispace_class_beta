import { useState, useMemo } from "react";
import { Search, ChevronDown, User, Calendar, Target, FileText, BookOpen } from "lucide-react";
import { useLocation } from "wouter";
import { Input } from "@/components/ui/input";
import { assignments, getThoiGian } from "@/data/assignmentsData";
import type { TrangThai, LoaiBai, Assignment } from "@/data/assignmentsData";
import AssignmentViewModal from "@/components/AssignmentViewModal";

const PRIMARY = "#183A68";
const SECONDARY = "#FDB913";
const NEUTRAL_GREY = "#64748B";
const BORDER_GREY = "#E2E8F0";
const BG = "#F8F9FA";
const PRIMARY_CONTAINER = "#F1F5F9";
const SUCCESS = "#10B981";
const WARNING = "#F59E0B";
const ERROR = "#EF4444";

function StatusBadge({ status }: { status: TrangThai }) {
  const map: Record<TrangThai, { bg: string; color: string; border: string }> = {
    "Đã nộp": { bg: "#ECFDF5", color: SUCCESS, border: "#A7F3D0" },
    "Nộp muộn": { bg: "#FFFBEB", color: WARNING, border: "#FDE68A" },
    "Chưa làm": { bg: "#F1F5F9", color: NEUTRAL_GREY, border: BORDER_GREY },
    "Quá hạn": { bg: "#FEF2F2", color: ERROR, border: "#FECACA" },
  };
  const s = map[status];
  return (
    <span
      className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap"
      style={{ backgroundColor: s.bg, color: s.color, border: `1px solid ${s.border}` }}
    >
      {status}
    </span>
  );
}

function FilterDropdown({ label, options, value, onChange }: {
  label: string; options: string[]; value: string; onChange: (v: string) => void;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative">
      <button
        onClick={() => setOpen(v => !v)}
        className="flex items-center gap-2 h-10 px-4 rounded-xl text-sm font-medium border transition-colors hover:bg-[#F1F5F9]"
        style={{ borderColor: BORDER_GREY, color: NEUTRAL_GREY }}
      >
        {value === "Tất cả" ? label : value}
        <ChevronDown className="h-3.5 w-3.5" />
      </button>
      {open && (
        <div
          className="absolute top-full right-0 mt-1 bg-white border rounded-xl shadow-lg z-50 overflow-hidden min-w-[150px]"
          style={{ borderColor: BORDER_GREY }}
        >
          {options.map(opt => (
            <div
              key={opt}
              onMouseDown={e => { e.preventDefault(); onChange(opt); setOpen(false); }}
              className="px-4 py-2.5 text-sm cursor-pointer transition-colors"
              style={{
                color: value === opt ? PRIMARY : NEUTRAL_GREY,
                backgroundColor: value === opt ? PRIMARY_CONTAINER : "transparent",
                fontWeight: value === opt ? 700 : 400,
              }}
            >
              {opt}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function YourAssignment() {
  const [, setLocation] = useLocation();
  const [search, setSearch] = useState("");
  const [filterLoai, setFilterLoai] = useState("Tất cả");
  const [filterTrangThai, setFilterTrangThai] = useState("Tất cả");
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const handleRowClick = (a: Assignment) => {
    setSelectedId(a.id);
  };

  const filtered = useMemo(() => {
    let data = [...assignments];
    if (search.trim()) data = data.filter(a => a.ten.toLowerCase().includes(search.toLowerCase()));
    if (filterLoai !== "Tất cả") data = data.filter(a => a.loai === filterLoai);
    if (filterTrangThai !== "Tất cả") data = data.filter(a => a.trangThai === filterTrangThai);
    return data;
  }, [search, filterLoai, filterTrangThai]);

  const selected = selectedId !== null ? assignments.find(a => a.id === selectedId) ?? null : null;

  return (
    <div className="min-h-screen py-8 px-6" style={{ backgroundColor: BG }}>
      {selected && <AssignmentViewModal a={selected} onClose={() => setSelectedId(null)} />}

      <div className="max-w-5xl mx-auto">
        {/* Title */}
        <h1 className="text-3xl font-bold text-center mb-8" style={{ color: PRIMARY }}>Your Assignment</h1>

        {/* Summary card */}
        <div className="rounded-2xl border mb-6 overflow-hidden" style={{ backgroundColor: "#fff", borderColor: BORDER_GREY }}>
          <div className="px-6 py-4 border-b" style={{ borderColor: BORDER_GREY }}>
            <span className="font-bold text-base" style={{ color: PRIMARY }}>Lớp: Sáng thứ 2 - 4 - 6</span>
          </div>
          <div className="grid grid-cols-5 divide-x py-5 px-2" style={{ divideColor: BORDER_GREY }}>
            <div className="flex items-start gap-3 px-4">
              <div className="h-10 w-10 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: PRIMARY_CONTAINER }}>
                <User className="h-5 w-5" style={{ color: SECONDARY }} />
              </div>
              <div>
                <p className="text-xs font-medium mb-0.5" style={{ color: NEUTRAL_GREY }}>Giáo viên</p>
                <p className="text-sm font-bold" style={{ color: PRIMARY }}>Nguyễn Văn Nam</p>
              </div>
            </div>
            <div className="flex items-start gap-3 px-4">
              <div className="h-10 w-10 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: PRIMARY_CONTAINER }}>
                <Calendar className="h-5 w-5" style={{ color: SECONDARY }} />
              </div>
              <div>
                <p className="text-xs font-medium mb-0.5" style={{ color: NEUTRAL_GREY }}>Thời gian lớp:</p>
                <p className="text-sm font-bold leading-snug" style={{ color: PRIMARY }}>19/9/2026 –<br />25/12/2026</p>
              </div>
            </div>
            <div className="flex items-start gap-3 px-4">
              <div className="h-10 w-10 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: PRIMARY_CONTAINER }}>
                <Target className="h-5 w-5" style={{ color: SECONDARY }} />
              </div>
              <div>
                <p className="text-xs font-medium mb-0.5" style={{ color: NEUTRAL_GREY }}>Mục tiêu</p>
                <p className="text-sm font-bold" style={{ color: PRIMARY }}>8.0</p>
              </div>
            </div>
            <div className="flex items-start gap-3 px-4">
              <div className="h-10 w-10 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: PRIMARY_CONTAINER }}>
                <FileText className="h-5 w-5" style={{ color: SECONDARY }} />
              </div>
              <div>
                <p className="text-xs font-medium mb-0.5" style={{ color: NEUTRAL_GREY }}>Bài tập đã nhận</p>
                <p className="text-sm font-bold" style={{ color: PRIMARY }}>12</p>
              </div>
            </div>
            <div className="flex items-start gap-3 px-4">
              <div className="h-10 w-10 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: PRIMARY_CONTAINER }}>
                <BookOpen className="h-5 w-5" style={{ color: SECONDARY }} />
              </div>
              <div>
                <p className="text-xs font-medium mb-0.5" style={{ color: NEUTRAL_GREY }}>Bài thi đã nhận</p>
                <p className="text-sm font-bold" style={{ color: PRIMARY }}>5</p>
              </div>
            </div>
          </div>
        </div>

        {/* Main card */}
        <div className="rounded-2xl border overflow-hidden" style={{ backgroundColor: "#fff", borderColor: BORDER_GREY }}>
          {/* Search + filters */}
          <div className="px-6 py-4 border-b flex items-center gap-4" style={{ borderColor: BORDER_GREY }}>
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4" style={{ color: NEUTRAL_GREY }} />
              <Input
                placeholder="Tìm kiếm theo tên bài tập"
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="pl-10 h-10 rounded-xl text-sm"
                style={{ borderColor: BORDER_GREY, color: PRIMARY }}
              />
            </div>
            <div className="flex-1" />
            <FilterDropdown
              label="Loại"
              options={["Tất cả", "Bài tập", "Bài thi"]}
              value={filterLoai}
              onChange={setFilterLoai}
            />
            <FilterDropdown
              label="Trạng thái"
              options={["Tất cả", "Đã nộp", "Chưa làm", "Nộp muộn", "Quá hạn"]}
              value={filterTrangThai}
              onChange={setFilterTrangThai}
            />
          </div>

          {/* Table */}
          <table className="w-full text-left">
            <thead>
              <tr style={{ backgroundColor: PRIMARY_CONTAINER }}>
                <th className="px-6 py-3.5 text-xs font-semibold" style={{ color: PRIMARY }}>Tên</th>
                <th className="px-6 py-3.5 text-xs font-semibold" style={{ color: PRIMARY }}>Loại</th>
                <th className="px-6 py-3.5 text-xs font-semibold text-center" style={{ color: PRIMARY }}>Ngày mở</th>
                <th className="px-6 py-3.5 text-xs font-semibold text-center" style={{ color: PRIMARY }}>Hạn nộp</th>
                <th className="px-6 py-3.5 text-xs font-semibold text-center" style={{ color: PRIMARY }}>Thời gian làm bài</th>
                <th className="px-6 py-3.5 text-xs font-semibold text-center" style={{ color: PRIMARY }}>Điểm</th>
                <th className="px-6 py-3.5 text-xs font-semibold text-center" style={{ color: PRIMARY }}>Trạng thái</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(a => (
                <tr
                  key={a.id}
                  className="border-t transition-colors hover:bg-[#F8F9FA] cursor-pointer"
                  style={{ borderColor: BORDER_GREY }}
                  onClick={() => handleRowClick(a)}
                >
                  <td className="px-6 py-4 text-sm font-semibold" style={{ color: PRIMARY }}>{a.ten}</td>
                  <td className="px-6 py-4 text-sm whitespace-nowrap" style={{ color: NEUTRAL_GREY }}>{a.loai}</td>
                  <td className="px-6 py-4 text-center whitespace-nowrap">
                    <p className="text-sm font-semibold" style={{ color: PRIMARY }}>{a.ngayMoTime}</p>
                    <p className="text-xs" style={{ color: NEUTRAL_GREY }}>{a.ngayMoDate}</p>
                  </td>
                  <td className="px-6 py-4 text-center whitespace-nowrap">
                    <p className="text-sm font-semibold" style={{ color: PRIMARY }}>{a.hanNopTime}</p>
                    <p className="text-xs" style={{ color: NEUTRAL_GREY }}>{a.hanNopDate}</p>
                  </td>
                  <td className="px-6 py-4 text-sm text-center" style={{ color: NEUTRAL_GREY }}>
                    {getThoiGian(a.taskType)}
                  </td>
                  <td className="px-6 py-4 text-sm font-bold text-center" style={{ color: PRIMARY }}>
                    {a.diem !== null ? a.diem.toFixed(1) : "-"}
                  </td>
                  <td className="px-6 py-4 text-center">
                    <StatusBadge status={a.trangThai} />
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-sm" style={{ color: NEUTRAL_GREY }}>
                    Không tìm thấy bài tập nào.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
