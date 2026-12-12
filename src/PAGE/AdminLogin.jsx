import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import {
  Code2,
  Mail,
  ArrowRight,
  Terminal,
  CheckCircle2,
  LoaderCircle,
  ShieldCheck,
  AlertCircle,
  RefreshCw,
  LockKeyhole,
  ArrowLeft,
} from "lucide-react";
import api from "../lib/axios";

// ================= API CONFIGURATION =================

// const API = axios.create({
//   baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",

//   withCredentials: true,
//   timeout: 15000,

//   headers: {
//     "Content-Type": "application/json",
//     Accept: "application/json",
//   },
// });

// ================= ERROR HANDLER =================

const getErrorMessage = (error, action = "request") => {
  // Network error
  if (!error.response) {
    if (error.code === "ECONNABORTED") {
      return "Request timeout. Please try again.";
    }

    if (!navigator.onLine) {
      return "No internet connection. Please check your network.";
    }

    return "Unable to connect to server. Please try again later.";
  }

  const status = error.response.status;
  const backendMessage = error.response.data?.message;

  switch (status) {
    case 400:
      return backendMessage || "Invalid information. Please check your input.";

    case 401:
      return backendMessage || "Unauthorized access. Please check your email.";

    case 403:
      return backendMessage || "You are not allowed to perform this action.";

    case 404:
      return "Authentication endpoint not found. Please contact support.";

    case 408:
      return "Request timeout. Please try again.";

    case 409:
      return backendMessage || "Request conflict. Please try again.";

    case 422:
      return backendMessage || "Please enter valid information.";

    case 429:
      return (
        backendMessage || "Too many requests. Please wait before trying again."
      );

    case 500:
      return "Internal server error. Please try again later.";

    case 502:
    case 503:
    case 504:
      return "Server is temporarily unavailable. Please try again later.";

    default:
      return backendMessage || `Unable to ${action}. Please try again.`;
  }
};

// ================= MAIN COMPONENT =================

const AdminLogin = () => {
  const navigate = useNavigate();

  // Form states
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");

  // Authentication step
  const [step, setStep] = useState("email");

  // Loading states
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);

  // Messages
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  // Resend countdown
  const [countdown, setCountdown] = useState(0);

  // Prevent duplicate requests
  const requestLock = useRef(false);

  // ================= COUNTDOWN =================

  useEffect(() => {
    if (countdown <= 0) return;

    const timer = setTimeout(() => {
      setCountdown((previous) => Math.max(0, previous - 1));
    }, 1000);

    return () => clearTimeout(timer);
  }, [countdown]);

  // ================= RESET MESSAGES =================

  const clearMessages = () => {
    setError("");
    setMessage("");
  };

  // ================= SEND OTP =================

  const handleSendOTP = async (e) => {
    e.preventDefault();

    if (requestLock.current) return;

    clearMessages();

    const normalizedEmail = email.trim().toLowerCase();

    if (!normalizedEmail) {
      setError("Please enter your admin email.");
      return;
    }

    if (countdown > 0) {
      setError(
        `Please wait ${countdown} seconds before requesting another OTP.`,
      );
      return;
    }

    try {
      requestLock.current = true;
      setLoading(true);

      const { data } = await api.post("/api/auth/send-otp", {
        email: normalizedEmail,
      });

      setEmail(normalizedEmail);
      setOtp("");
      setStep("otp");
      setCountdown(60);

      setMessage(data.message || "Verification code sent successfully.");
    } catch (err) {
      console.error("SEND OTP ERROR:", err.response?.data || err);

      setError(getErrorMessage(err, "send OTP"));
    } finally {
      setLoading(false);
      requestLock.current = false;
    }
  };

  // ================= RESEND OTP =================

  const handleResendOTP = async () => {
    if (requestLock.current || countdown > 0) return;

    clearMessages();

    try {
      requestLock.current = true;
      setResending(true);

      const { data } = await api.post("/api/auth/send-otp", {
        email,
      });

      setOtp("");
      setCountdown(60);

      setMessage(data.message || "A new OTP has been sent to your email.");
    } catch (err) {
      console.error("RESEND OTP ERROR:", err.response?.data || err);

      setError(getErrorMessage(err, "resend OTP"));
    } finally {
      setResending(false);
      requestLock.current = false;
    }
  };

  // ================= VERIFY OTP =================

  const handleVerifyOTP = async (e) => {
    e.preventDefault();

    if (requestLock.current) return;

    clearMessages();

    if (!/^\d{6}$/.test(otp)) {
      setError("Please enter a valid 6-digit OTP.");
      return;
    }

    try {
      requestLock.current = true;
      setLoading(true);

      const data  = await api.post("/api/auth/verify-otp", {
        email,
        otp,
      });

      setMessage(data.message || "Login successful.");

      // Server sets HttpOnly authentication cookies.
      navigate("/adminDashboard", { replace: true });
    } catch (err) {
      console.error("VERIFY OTP ERROR:", err.response?.data || err);

      setError(getErrorMessage(err, "verify OTP"));

      // Clear OTP after unsuccessful verification.
      if (err.response?.status === 400) {
        setOtp("");
      }

      // If OTP has expired or is unavailable,
      // user can request a new one.
      if (err.response?.status === 429 || err.response?.status === 400) {
        const backendMessage = err.response?.data?.message?.toLowerCase() || "";

        if (
          backendMessage.includes("expired") ||
          backendMessage.includes("not found") ||
          backendMessage.includes("maximum")
        ) {
          setCountdown(0);
        }
      }
    } finally {
      setLoading(false);
      requestLock.current = false;
    }
  };

  // ================= CHANGE EMAIL =================

  const handleChangeEmail = () => {
    setStep("email");
    setOtp("");
    clearMessages();
  };

  // ================= UI =================

  return (
    <div className="min-h-screen bg-[#090b10] text-white flex items-center justify-center p-4 sm:p-8">
      <div className="w-full max-w-6xl grid lg:grid-cols-2 gap-8 items-center">
        {/* ================= LEFT SIDE ================= */}

        <div className="space-y-6">
          {/* BRAND */}

          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center">
              <Code2 className="text-cyan-400" size={24} />
            </div>

            <div>
              <h1 className="text-xl font-bold tracking-wide">
                Developer<span className="text-cyan-400">.</span>
              </h1>

              <p className="text-xs text-gray-500">
                Portfolio Admin Authentication
              </p>
            </div>
          </div>

          {/* CODE EDITOR */}

          <div className="rounded-2xl border border-white/10 bg-[#111111] overflow-hidden shadow-2xl">
            {/* EDITOR HEADER */}

            <div className="h-16 flex items-center justify-between px-5 border-b border-white/10 bg-[#171717]">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-red-500" />
                <span className="w-3 h-3 rounded-full bg-yellow-400" />
                <span className="w-3 h-3 rounded-full bg-green-500" />
              </div>

              <span className="text-sm font-mono text-gray-400">
                developer.html
              </span>

              <Code2 size={18} className="text-gray-500" />
            </div>

            {/* CODE CONTENT */}

            <div className="p-6 sm:p-9 font-mono text-sm sm:text-base leading-9 overflow-x-auto">
              <p className="text-blue-400 italic mb-5">
                &lt;!-- Profile Info --&gt;
              </p>

              <p className="text-cyan-400">&lt;developer</p>

              <div className="pl-5">
                <p>
                  <span className="text-yellow-400">name</span>
                  <span className="text-white">="Daud Khan"</span>
                </p>

                <p>
                  <span className="text-yellow-400">role</span>
                  <span className="text-white">="Full Stack Developer"</span>
                </p>

                <p>
                  <span className="text-yellow-400">location</span>
                  <span className="text-white">="India / Uttar Pradesh"</span>
                </p>
              </div>

              <p className="text-cyan-400">/&gt;</p>

              <div className="mt-10">
                <p className="text-cyan-400">&lt;skills&gt;</p>

                <div className="pl-5">
                  <p className="text-cyan-400">&lt;tech&gt;</p>

                  <p className="text-white leading-8">
                    HTML5, CSS3, React.js,
                    <br />
                    Node.js, Express.js, MongoDB
                  </p>

                  <p className="text-cyan-400">&lt;/tech&gt;</p>

                  <p className="text-cyan-400 mt-3">
                    &lt;focus&gt;
                    <span className="text-white">
                      Responsive UI / Full-Stack
                    </span>
                  </p>

                  <p className="text-cyan-400">&lt;/focus&gt;</p>
                </div>

                <p className="text-cyan-400">&lt;/skills&gt;</p>
              </div>
            </div>

            {/* EDITOR FOOTER */}

            <div className="h-11 border-t border-white/10 bg-[#171717] px-5 flex items-center justify-between text-xs font-mono">
              <span className="text-gray-500">HTML · UTF-8</span>

              <span className="flex items-center gap-2 text-green-400">
                <span className="w-2 h-2 rounded-full bg-green-400" />
                Online
              </span>
            </div>
          </div>

          <p className="text-center text-xs text-gray-600">
            &lt; Code with passion. Build with purpose. /&gt;
          </p>
        </div>

        {/* ================= RIGHT SIDE ================= */}

        <div className="w-full max-w-md mx-auto lg:ml-auto">
          <div className="rounded-2xl border border-white/10 bg-[#11141c] p-6 sm:p-8 shadow-2xl">
            {/* ICON */}

            <div className="w-14 h-14 rounded-2xl bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center mb-6">
              {step === "email" ? (
                <ShieldCheck className="text-cyan-400" size={27} />
              ) : (
                <LockKeyhole className="text-cyan-400" size={27} />
              )}
            </div>

            {/* HEADING */}

            <p className="text-xs font-semibold tracking-[3px] text-cyan-400 uppercase">
              Admin Authentication
            </p>

            <h2 className="text-3xl font-bold mt-3">
              {step === "email" ? "Welcome Back" : "Verify OTP"}
            </h2>

            <p className="text-sm text-gray-500 mt-3 leading-6">
              {step === "email"
                ? "Enter your authorized admin email to receive a secure login code."
                : `We have sent a 6-digit verification code to ${email}.`}
            </p>

            {/* ERROR MESSAGE */}

            {error && (
              <div
                role="alert"
                aria-live="polite"
                className="mt-5 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm flex items-start gap-2"
              >
                <AlertCircle size={18} className="shrink-0 mt-0.5" />

                <p>{error}</p>
              </div>
            )}

            {/* SUCCESS MESSAGE */}

            {message && (
              <div
                role="status"
                aria-live="polite"
                className="mt-5 p-3 rounded-xl bg-green-500/10 border border-green-500/20 text-green-400 text-sm flex items-start gap-2"
              >
                <CheckCircle2 size={18} className="shrink-0 mt-0.5" />

                <p>{message}</p>
              </div>
            )}

            {/* ================= EMAIL FORM ================= */}

            {step === "email" && (
              <form onSubmit={handleSendOTP} className="mt-8">
                <label
                  htmlFor="admin-email"
                  className="text-sm text-gray-300 block mb-2"
                >
                  Admin Email Address
                </label>

                <div className="relative">
                  <Mail
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                  />

                  <input
                    id="admin-email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@example.com"
                    required
                    disabled={loading}
                    className="w-full h-13 bg-[#090b10] border border-white/10 rounded-xl pl-12 pr-4 outline-none focus:border-cyan-400 transition text-white placeholder:text-gray-600 disabled:opacity-50"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading || !email.trim()}
                  className="w-full mt-6 h-13 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-black font-semibold flex items-center justify-center gap-2 transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <>
                      <LoaderCircle className="animate-spin" size={19} />
                      Sending OTP...
                    </>
                  ) : (
                    <>
                      Send Verification Code
                      <ArrowRight size={19} />
                    </>
                  )}
                </button>
              </form>
            )}

            {/* ================= OTP FORM ================= */}

            {step === "otp" && (
              <form onSubmit={handleVerifyOTP} className="mt-8">
                <label
                  htmlFor="admin-otp"
                  className="text-sm text-gray-300 block mb-2"
                >
                  Enter 6-Digit OTP
                </label>

                <input
                  id="admin-otp"
                  type="text"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  maxLength={6}
                  value={otp}
                  onChange={(e) => {
                    const value = e.target.value.replace(/\D/g, "").slice(0, 6);

                    setOtp(value);
                  }}
                  placeholder="000000"
                  required
                  disabled={loading}
                  className="w-full h-16 bg-[#090b10] border border-white/10 rounded-xl text-center text-2xl tracking-[12px] font-mono outline-none focus:border-cyan-400 transition text-cyan-400 placeholder:text-gray-700 disabled:opacity-50"
                />

                <p className="text-xs text-gray-600 mt-3">
                  Enter the verification code sent to your email.
                </p>

                {/* VERIFY BUTTON */}

                <button
                  type="submit"
                  disabled={loading || otp.length !== 6}
                  className="w-full mt-6 h-13 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-black font-semibold flex items-center justify-center gap-2 transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <>
                      <LoaderCircle className="animate-spin" size={19} />
                      Verifying...
                    </>
                  ) : (
                    <>
                      Verify & Login
                      <ArrowRight size={19} />
                    </>
                  )}
                </button>

                {/* RESEND OTP */}

                <div className="mt-5 text-center">
                  <p className="text-sm text-gray-500">
                    Didn't receive the code?
                  </p>

                  <button
                    type="button"
                    onClick={handleResendOTP}
                    disabled={resending || loading || countdown > 0}
                    className="mt-2 text-sm text-cyan-400 hover:text-cyan-300 transition disabled:text-gray-600 disabled:cursor-not-allowed inline-flex items-center gap-2"
                  >
                    {resending ? (
                      <>
                        <LoaderCircle size={15} className="animate-spin" />
                        Resending...
                      </>
                    ) : countdown > 0 ? (
                      <>
                        <RefreshCw size={15} />
                        Resend available in {countdown}s
                      </>
                    ) : (
                      <>
                        <RefreshCw size={15} />
                        Resend OTP
                      </>
                    )}
                  </button>
                </div>

                {/* CHANGE EMAIL */}

                <button
                  type="button"
                  onClick={handleChangeEmail}
                  disabled={loading || resending}
                  className="w-full mt-5 text-sm text-gray-400 hover:text-cyan-400 transition flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  <ArrowLeft size={15} />
                  Change Email Address
                </button>
              </form>
            )}

            {/* SECURITY INFO */}

            <div className="mt-8 pt-6 border-t border-white/10">
              <div className="flex items-center gap-3 text-gray-500">
                <ShieldCheck size={19} className="text-green-400 shrink-0" />

                <p className="text-xs leading-5">
                  Protected with OTP authentication and HttpOnly session
                  cookies.
                </p>
              </div>
            </div>
          </div>

          {/* FOOTER */}

          <p className="text-center text-xs text-gray-600 mt-6">
            <Terminal size={13} className="inline mr-2" />
            Authorized access only · Admin Panel
          </p>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
