import { Routes, Route } from "react-router-dom";
import Login from "./routes/Login";
import Register from "./routes/Register";
import VerifyEmail from "./routes/VerifyEmail";
import ForgotPassword from "./routes/ForgotPassword";
import ResetPassword from "./routes/ResetPassword";
import { AppLayout } from "@/components/layouts/AppLayout";
import Board from "@/features/jobs/pages/Board";
import Calendar from "@/features/jobs/pages/Calendar";
import Archived from "@/features/jobs/pages/Archived";


export const AppRoutes = () => {
    return (
        <Routes>
            <Route element={<AppLayout />}>
                <Route path="/job" element={<Board />} />
                <Route path="/calendar" element={<Calendar />} />
                <Route path="/archived" element={<Archived />} />
            </Route>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/email/verify/:code" element={<VerifyEmail />} />
            <Route path="/password/forgot" element={<ForgotPassword />} />
            <Route path="/password/reset" element={<ResetPassword />} />
        </Routes>
    );
};