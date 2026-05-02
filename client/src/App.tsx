import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import WritingPractice from "@/pages/writing-practice";
import WritingTask1 from "@/pages/writing-task-1";
import WritingTask1Practice from "@/pages/writing-task-1-practice";
import WritingTask2 from "@/pages/writing-task-2";
import WritingTask2Practice from "@/pages/writing-task-2-practice";
import Login from "@/pages/login";
import Blog from "@/pages/blog";
import WordPressDemo from "@/pages/wordpress-demo";
import VirtualExam from "@/pages/virtual-exam";
import ProgressTracking from "@/pages/progress-tracking";
import EssayGrading from "@/pages/essay-grading";
import EssayDetail from "@/pages/essay-detail";
import EssayFeedback from "@/pages/essay-feedback";
import Wordcraft from "@/pages/wordcraft";
import WordcraftWords from "@/pages/wordcraft-words";
import WordcraftCardDetails from "@/pages/wordcraft-card-details";
import WordcraftWordDetail from "@/pages/wordcraft-word-detail";
import Admin from "@/pages/admin";
import ExamLibrary from "@/pages/exam-library";
import Onboarding from "@/pages/onboarding";
import VirtualExamLobby from "@/pages/virtual-exam-lobby";
import ClassProgress from "@/pages/class-progress";
import StudentPT from "@/pages/student-pt";
import FeedbackImprove from "@/pages/feedback-improve";
import AssignmentManagement from "@/pages/assignment-management";
import AssignmentDetail from "@/pages/assignment-detail";
import YourAssignment from "@/pages/your-assignment";
import Roadmap from "@/pages/roadmap";
import TeacherSpace from "@/pages/teacher";

import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";

function Router() {
  const [location] = useLocation();
  const isAdminRoute = location.startsWith("/admin");

  if (isAdminRoute) {
    return (
      <Switch>
        <Route path="/admin" component={Admin} />
      </Switch>
    );
  }

  const isTeacherRoute = location.startsWith("/teacher");

  if (isTeacherRoute) {
    return (
      <Switch>
        <Route path="/teacher" component={TeacherSpace} />
      </Switch>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <div className="flex-grow pt-0">
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/writing-practice" component={WritingPractice} />
          <Route path="/writing-task-1" component={WritingTask1} />
          <Route path="/writing-task-1/practice" component={WritingTask1Practice} />
          <Route path="/writing-task-2" component={WritingTask2} />
          <Route path="/writing-task-2/practice" component={WritingTask2Practice} />
          <Route path="/blog" component={Blog} />
          <Route path="/wordpress-demo" component={WordPressDemo} />
          <Route path="/login" component={Login} />
          <Route path="/virtual-exam" component={VirtualExam} />
          <Route path="/progress-tracking" component={ProgressTracking} />
          <Route path="/essay-grading" component={EssayGrading} />
          <Route path="/essay/:id" component={EssayDetail} />
          <Route path="/essay/:id/feedback" component={EssayFeedback} />
          <Route path="/exam-library" component={ExamLibrary} />
          <Route path="/onboarding" component={Onboarding} />
          <Route path="/virtual-exam-lobby" component={VirtualExamLobby} />
          <Route path="/class-progress" component={ClassProgress} />
          <Route path="/student-pt" component={StudentPT} />
          <Route path="/feedback-improve" component={FeedbackImprove} />
          <Route path="/feedback-imporve" component={FeedbackImprove} />
          <Route path="/assignment_management" component={AssignmentManagement} />
          <Route path="/assignment-detail" component={AssignmentDetail} />
          <Route path="/your-assignment" component={YourAssignment} />
          <Route path="/roadmap" component={Roadmap} />
          <Route path="/wordcraft" component={Wordcraft} />
          <Route path="/wordcraft/:cardId/words" component={WordcraftWords} />
          <Route path="/wordcraft/:cardId" component={WordcraftCardDetails} />
          <Route path="/wordcraft/:cardId/word/:wordId" component={WordcraftWordDetail} />
          <Route path="/about" component={NotFound} />
          <Route path="/vocabulary" component={NotFound} />
          <Route path="/progress" component={NotFound} />
          <Route component={NotFound} />
        </Switch>
      </div>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router />
      <Toaster />
    </QueryClientProvider>
  );
}

export default App;
