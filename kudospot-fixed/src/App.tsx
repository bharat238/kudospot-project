import { lazy, Suspense } from "react";
import { RouteSeo } from "@/components/Seo";
import { PageSkeleton } from "@/components/PageSkeleton";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/contexts/AuthContext";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import ScrollToTop from "./components/ScrollToTop";
import Landing from "./pages/Landing";

const Login = lazy(() => import("./pages/Login"));
const Signup = lazy(() => import("./pages/Signup"));
const ForgotPassword = lazy(() => import("./pages/ForgotPassword"));
const ResetPassword = lazy(() => import("./pages/ResetPassword"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const Testimonials = lazy(() => import("./pages/Testimonials"));
const Settings = lazy(() => import("./pages/Settings"));
const Collect = lazy(() => import("./pages/Collect"));
const Widgets = lazy(() => import("./pages/Widgets"));
const CaseStudies = lazy(() => import("./pages/CaseStudies"));
const SocialPosts = lazy(() => import("./pages/SocialPosts"));
const Analytics = lazy(() => import("./pages/Analytics"));
const Upgrade = lazy(() => import("./pages/Upgrade"));
const PublicForm = lazy(() => import("./pages/PublicForm"));
const Approve = lazy(() => import("./pages/Approve"));
const Decline = lazy(() => import("./pages/Decline"));
const Embed = lazy(() => import("./pages/Embed"));
const PublicCaseStudy = lazy(() => import("./pages/PublicCaseStudy"));
const WallOfLove = lazy(() => import("./pages/WallOfLove"));
const NotFound = lazy(() => import("./pages/NotFound"));
const Privacy = lazy(() => import("./pages/Privacy"));
const Terms = lazy(() => import("./pages/Terms"));
const Pricing = lazy(() => import("./pages/Pricing"));
const Affiliates = lazy(() => import("./pages/Affiliates"));
const Contact = lazy(() => import("./pages/Contact"));
const Changelog = lazy(() => import("./pages/Changelog"));
const Help = lazy(() => import("./pages/Help"));
const VsSenja = lazy(() => import("./pages/compare/VsSenja"));
const ForFreelancers = lazy(() => import("./pages/for/Freelancers"));

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <ScrollToTop />
          <RouteSeo />
          <Suspense fallback={<PageSkeleton />}>
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/reset-password" element={<ResetPassword />} />
            <Route path="/collect/:slug" element={<PublicForm />} />
            <Route path="/approve/:token" element={<Approve />} />
            <Route path="/decline/:token" element={<Decline />} />
            <Route path="/embed/:id" element={<Embed />} />
            <Route path="/case-studies/:slug" element={<PublicCaseStudy />} />
            <Route path="/wall/:slug" element={<WallOfLove />} />
            <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
            <Route path="/testimonials" element={<ProtectedRoute><Testimonials /></ProtectedRoute>} />
            <Route path="/collect" element={<ProtectedRoute><Collect /></ProtectedRoute>} />
            <Route path="/widgets" element={<ProtectedRoute><Widgets /></ProtectedRoute>} />
            <Route path="/case-studies" element={<ProtectedRoute><CaseStudies /></ProtectedRoute>} />
            <Route path="/social-posts" element={<ProtectedRoute><SocialPosts /></ProtectedRoute>} />
            <Route path="/analytics" element={<ProtectedRoute><Analytics /></ProtectedRoute>} />
            <Route path="/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />
            <Route path="/upgrade" element={<ProtectedRoute><Upgrade /></ProtectedRoute>} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/affiliates" element={<Affiliates />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/changelog" element={<Changelog />} />
            <Route path="/help" element={<Help />} />
            <Route path="/compare/senja" element={<VsSenja />} />
            <Route path="/for/freelancers" element={<ForFreelancers />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
          </Suspense>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
