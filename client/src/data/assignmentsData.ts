export type TrangThai = "Đã nộp" | "Chưa làm" | "Nộp muộn" | "Quá hạn";
export type LoaiBai = "Bài tập" | "Bài thi";
export type TaskType = "task1" | "task2" | "full";

export interface Assignment {
  id: number;
  ten: string;
  loai: LoaiBai;
  taskType: TaskType;
  ngayMoTime: string;
  ngayMoDate: string;
  hanNopTime: string;
  hanNopDate: string;
  diem: number | null;
  trangThai: TrangThai;
  luuY: string | null;
  de: string;
  choPhepAI: boolean;
}

export const assignments: Assignment[] = [
  { id: 1, ten: "Writing Task 1 - Line Graph", loai: "Bài tập", taskType: "task1", ngayMoTime: "08:00", ngayMoDate: "20/12/2026", hanNopTime: "23:59", hanNopDate: "23/12/2026", diem: 7.5, trangThai: "Đã nộp", luuY: "Làm đề bài được nhận và áp dụng công thức PEER như đã hướng dẫn", de: "The line graph below shows the change in the amount of several gases that are causing the greenhouse effect in the atmosphere between 1990 and 2020. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.", choPhepAI: false },
  { id: 2, ten: "Writing Task 2 - Opinion", loai: "Bài tập", taskType: "task2", ngayMoTime: "09:00", ngayMoDate: "21/12/2026", hanNopTime: "22:00", hanNopDate: "24/12/2026", diem: 8.0, trangThai: "Đã nộp", luuY: null, de: "Task 2: In today's world of advanced science and technology, we still greatly value our artists such as musicians, painters and writers. What can arts tell us about life that science and technology cannot?", choPhepAI: true },
  { id: 3, ten: "Full IELTS Test 1", loai: "Bài thi", taskType: "full", ngayMoTime: "08:00", ngayMoDate: "22/12/2026", hanNopTime: "21:00", hanNopDate: "25/12/2026", diem: null, trangThai: "Chưa làm", luuY: null, de: "", choPhepAI: false },
  { id: 4, ten: "Writing Task 1 - Bar Chart", loai: "Bài tập", taskType: "task1", ngayMoTime: "10:00", ngayMoDate: "23/12/2026", hanNopTime: "22:00", hanNopDate: "26/12/2026", diem: 6.5, trangThai: "Nộp muộn", luuY: "Làm đề bài được nhận và áp dụng công thức PEER như đã hướng dẫn", de: "The bar chart below shows the percentage of people who used the internet for different purposes in 2020. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.", choPhepAI: true },
  { id: 5, ten: "Writing Task 2 - Discussion", loai: "Bài tập", taskType: "task2", ngayMoTime: "14:00", ngayMoDate: "24/12/2026", hanNopTime: "23:59", hanNopDate: "27/12/2026", diem: null, trangThai: "Quá hạn", luuY: null, de: "Task 2: Some people think that the best way to reduce crime is to give longer prison sentences. Others, however, believe there are better alternative ways of reducing crime. Discuss both views and give your own opinion.", choPhepAI: false },
  { id: 6, ten: "Full IELTS Test 2", loai: "Bài thi", taskType: "full", ngayMoTime: "08:30", ngayMoDate: "25/12/2026", hanNopTime: "21:30", hanNopDate: "28/12/2026", diem: 7.0, trangThai: "Đã nộp", luuY: null, de: "", choPhepAI: false },
  { id: 7, ten: "Writing Task 1 - Pie Chart", loai: "Bài tập", taskType: "task1", ngayMoTime: "09:15", ngayMoDate: "26/12/2026", hanNopTime: "22:15", hanNopDate: "29/12/2026", diem: 8.5, trangThai: "Đã nộp", luuY: "Làm đề bài được nhận và áp dụng công thức PEER như đã hướng dẫn", de: "The pie charts below show the proportion of household income spent on different categories in 2000 and 2020. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.", choPhepAI: true },
  { id: 8, ten: "Writing Task 2 - Problem Solution", loai: "Bài tập", taskType: "task2", ngayMoTime: "08:45", ngayMoDate: "27/12/2026", hanNopTime: "23:59", hanNopDate: "30/12/2026", diem: null, trangThai: "Chưa làm", luuY: null, de: "Task 2: In many cities, traffic congestion is a major problem. What are the causes of this and what measures can be taken to reduce traffic congestion?", choPhepAI: true },
  { id: 9, ten: "Full IELTS Test 3", loai: "Bài thi", taskType: "full", ngayMoTime: "07:30", ngayMoDate: "28/12/2026", hanNopTime: "20:30", hanNopDate: "31/12/2026", diem: 6.0, trangThai: "Nộp muộn", luuY: null, de: "", choPhepAI: false },
  { id: 10, ten: "Writing Task 2 - Advantage Disadvantage", loai: "Bài tập", taskType: "task2", ngayMoTime: "10:30", ngayMoDate: "29/12/2026", hanNopTime: "23:00", hanNopDate: "01/01/2027", diem: null, trangThai: "Quá hạn", luuY: null, de: "Task 2: Some people believe that the advantages of owning a car outweigh the disadvantages. To what extent do you agree or disagree.", choPhepAI: false },
];

export function getThoiGian(taskType: TaskType): string {
  if (taskType === "task1") return "20 phút";
  if (taskType === "task2") return "40 phút";
  return "60 phút";
}
