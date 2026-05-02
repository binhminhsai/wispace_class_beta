import { X, Calendar, Clock, Bot } from "lucide-react";
import { useLocation } from "wouter";
import { Assignment, getThoiGian } from "@/data/assignmentsData";

const PRIMARY = "#183A68";
const NEUTRAL_GREY = "#64748B";
const BORDER_GREY = "#E2E8F0";
const PRIMARY_CONTAINER = "#F1F5F9";
const ERROR = "#EF4444";
const SUCCESS = "#10B981";
const WARNING = "#F59E0B";

export default function AssignmentViewModal({ a, onClose }: { a: Assignment; onClose: () => void }) {
  const [, setLocation] = useLocation();

  const isQuaHan = a.trangThai === "Quá hạn";
  const isDaNop = a.trangThai === "Đã nộp";
  const isNopMuon = a.trangThai === "Nộp muộn";
  const isShowKetQua = isDaNop || isNopMuon;

  const handleLamBai = () => {
    if (isQuaHan) return;
    onClose();
    setLocation("/writing-practice");
  };

  const handleXemKetQua = () => {
    onClose();
    setLocation("/feedback-improve");
  };

  const luuYText = a.luuY ?? "Không có lưu ý từ giáo viên";
  const isNoLuuY = !a.luuY;
  const thoiGian = getThoiGian(a.taskType);

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center p-4"
      style={{ backgroundColor: "rgba(0,0,0,0.4)" }}
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden flex flex-col"
        style={{ maxHeight: "90vh" }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b" style={{ borderColor: BORDER_GREY }}>
          <h3 className="text-base font-bold" style={{ color: PRIMARY }}>{a.ten}</h3>
          <button
            onClick={onClose}
            className="h-8 w-8 flex items-center justify-center rounded-lg hover:bg-[#F1F5F9] transition-colors"
            style={{ color: NEUTRAL_GREY }}
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5" style={{ scrollbarWidth: "thin" }}>
          {/* Lưu ý từ giáo viên */}
          <div className="rounded-xl border p-4" style={{ borderColor: BORDER_GREY }}>
            <p className="text-sm font-bold mb-1.5 text-red-500">Lưu ý từ giáo viên:</p>
            <p
              className="text-sm"
              style={{
                color: isNoLuuY ? NEUTRAL_GREY : "#374151",
                fontStyle: isNoLuuY ? "italic" : "normal",
              }}
            >
              {luuYText}
            </p>
          </div>

          {/* Đề */}
          <div className="rounded-xl border p-4" style={{ borderColor: BORDER_GREY }}>
            <p className="text-sm font-bold mb-2" style={{ color: PRIMARY }}>Đề:</p>
            {a.loai === "Bài thi" ? (
              <p className="text-sm italic" style={{ color: NEUTRAL_GREY }}>
                Bạn không thể xem trước nội dung đề Writing
              </p>
            ) : (
              <p className="text-sm leading-relaxed" style={{ color: "#374151" }}>
                <span className="font-bold">
                  {a.taskType === "task1" ? "Task 1: " : "Task 2: "}
                </span>
                {a.de.replace(/^Task \d: /, "")}
              </p>
            )}
          </div>

          {/* Thông tin */}
          <div className="rounded-xl border p-4" style={{ borderColor: BORDER_GREY }}>
            <p className="text-sm font-bold mb-3" style={{ color: PRIMARY }}>Thông tin</p>
            <div className="space-y-2.5">
              <div className="flex items-center gap-3">
                <Calendar className="h-4 w-4 shrink-0" style={{ color: NEUTRAL_GREY }} />
                <span className="text-sm" style={{ color: NEUTRAL_GREY }}>Ngày mở:</span>
                <span className="text-sm font-semibold ml-auto" style={{ color: PRIMARY }}>
                  {a.ngayMoTime} – {a.ngayMoDate}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Calendar className="h-4 w-4 shrink-0" style={{ color: ERROR }} />
                <span className="text-sm" style={{ color: NEUTRAL_GREY }}>Hạn nộp:</span>
                <span className="text-sm font-semibold ml-auto" style={{ color: ERROR }}>
                  {a.hanNopTime} – {a.hanNopDate}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="h-4 w-4 shrink-0" style={{ color: NEUTRAL_GREY }} />
                <span className="text-sm" style={{ color: NEUTRAL_GREY }}>Thời gian làm bài:</span>
                <span className="text-sm font-semibold ml-auto" style={{ color: PRIMARY }}>
                  {thoiGian}
                </span>
              </div>

              {/* Divider */}
              <div className="border-t pt-2.5" style={{ borderColor: BORDER_GREY }}>
                <div className="flex items-start gap-3">
                  <Bot
                    className="h-4 w-4 shrink-0 mt-0.5"
                    style={{ color: a.choPhepAI ? "#6366F1" : NEUTRAL_GREY }}
                  />
                  <p
                    className="text-xs leading-relaxed"
                    style={{ color: a.choPhepAI ? "#6366F1" : NEUTRAL_GREY }}
                  >
                    {a.choPhepAI
                      ? "Giáo viên cho phép AI hỗ trợ đối với bài viết này."
                      : "Giáo viên không cho phép AI hỗ trợ đối với bài viết này."}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t space-y-2.5" style={{ borderColor: BORDER_GREY }}>
          {isNopMuon && (
            <p className="text-xs font-medium text-center" style={{ color: WARNING }}>
              Bạn đã nộp muộn so với thời hạn. Bạn có muốn xem kết quả không?
            </p>
          )}
          {isDaNop && (
            <p className="text-xs font-medium text-center" style={{ color: SUCCESS }}>
              Bạn đã nộp bài. Bạn có muốn xem kết quả không?
            </p>
          )}
          {isQuaHan && (
            <p className="text-xs font-medium text-center" style={{ color: ERROR }}>
              Đã quá thời hạn nộp bài, bạn không thể làm bài được nữa.
            </p>
          )}

          {isShowKetQua ? (
            <button
              onClick={handleXemKetQua}
              className="w-full h-12 rounded-xl text-base font-bold border-2 transition-all"
              style={{
                borderColor: PRIMARY,
                color: "#fff",
                backgroundColor: PRIMARY,
                cursor: "pointer",
              }}
            >
              Xem kết quả
            </button>
          ) : (
            <button
              onClick={handleLamBai}
              disabled={isQuaHan}
              className="w-full h-12 rounded-xl text-base font-bold border-2 transition-all"
              style={{
                borderColor: isQuaHan ? BORDER_GREY : PRIMARY,
                color: isQuaHan ? NEUTRAL_GREY : PRIMARY,
                backgroundColor: isQuaHan ? PRIMARY_CONTAINER : "transparent",
                cursor: isQuaHan ? "not-allowed" : "pointer",
                opacity: isQuaHan ? 0.6 : 1,
              }}
            >
              Làm bài
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
