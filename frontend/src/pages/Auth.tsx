import { useState } from "react";
import type { FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ShieldCheck,
  Ticket,
  History,
  User,
  Lock,
  Mail,
  Phone,
  LogIn,
  UserPlus,
  Sparkles,
} from "lucide-react";
import { loginUser, registerUser } from "../services/auth";

type AuthProps = {
  mode: "login" | "register";
};

const featureBadges = [
  { icon: Ticket, title: "Saved PNRs", desc: "Quick seat lookup" },
  { icon: ShieldCheck, title: "Official Rates", desc: "Approved IRCTC prices" },
  { icon: History, title: "Past Orders", desc: "Order & bill history" },
];

function Auth({ mode }: AuthProps) {
  const navigate = useNavigate();
  const isRegister = mode === "register";
  const [loginMethod, setLoginMethod] = useState<"userId" | "phone">("userId");
  const [username, setUsername] = useState("");
  const [userId, setUserId] = useState("");
  const [loginIdentifier, setLoginIdentifier] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const result = isRegister
      ? registerUser({
          username: username.trim(),
          userId: userId.trim(),
          phone: phone.trim(),
          email: email.trim(),
          password,
        })
      : loginUser(loginMethod, loginIdentifier.trim(), password);

    setMessage(result.message);
    setIsSuccess(result.ok);

    if (!result.ok) return;

    window.setTimeout(() => {
      navigate("/menu");
    }, 700);
  };

  return (
    <main className="min-h-screen bg-[#f7f3ea] text-slate-950">
      <section className="mx-auto grid max-w-6xl gap-8 px-5 py-8 md:grid-cols-[1fr_420px] md:px-6">
        <div className="flex flex-col justify-center rounded-xl border border-slate-200 bg-white p-6 shadow-2xs">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-orange-700">
            <Sparkles className="h-4 w-4 text-orange-600" />
            <span>Passenger Account</span>
          </div>
          <h1 className="mt-3 text-3xl font-bold md:text-5xl text-slate-950">
            {isRegister ? "Create Passenger Account" : "Welcome to RailGuard"}
          </h1>
          <p className="mt-4 max-w-2xl text-slate-600 text-sm leading-6">
            Save your PNR, track food deliveries to your seat, and check past
            bill reports.
          </p>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {featureBadges.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-xl border border-orange-100 bg-[#fffaf0] p-4 shadow-2xs flex flex-col justify-between"
                >
                  <Icon className="h-5 w-5 text-orange-600 mb-2" />
                  <div>
                    <p className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                      {item.title}
                    </p>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs"
        >
          <div className="flex rounded-lg bg-slate-100 p-1 text-sm font-bold">
            <Link
              to="/login"
              className={`flex-1 inline-flex items-center justify-center gap-1.5 rounded-md px-4 py-2 text-center transition-colors ${
                !isRegister
                  ? "bg-white text-orange-800 shadow-xs"
                  : "text-slate-500 hover:text-slate-900"
              }`}
            >
              <LogIn className="h-4 w-4" />
              <span>Login</span>
            </Link>
            <Link
              to="/register"
              className={`flex-1 inline-flex items-center justify-center gap-1.5 rounded-md px-4 py-2 text-center transition-colors ${
                isRegister
                  ? "bg-white text-orange-800 shadow-xs"
                  : "text-slate-500 hover:text-slate-900"
              }`}
            >
              <UserPlus className="h-4 w-4" />
              <span>Register</span>
            </Link>
          </div>

          <h2 className="mt-6 text-2xl font-black">
            {isRegister ? "Create Account" : "Sign In"}
          </h2>

          <div className="mt-5 grid gap-4">
            {isRegister && (
              <>
                <label className="text-xs font-bold uppercase tracking-wider text-slate-600">
                  <span className="flex items-center gap-1.5 mb-1">
                    <User className="h-3.5 w-3.5 text-orange-600" />
                    Full Name
                  </span>
                  <input
                    required
                    value={username}
                    onChange={(event) => setUsername(event.target.value)}
                    className="w-full rounded-lg border border-slate-300 p-2.5 text-sm font-semibold text-slate-950 outline-none focus:border-orange-500"
                    placeholder="Enter your name"
                  />
                </label>

                <label className="text-xs font-bold uppercase tracking-wider text-slate-600">
                  <span className="flex items-center gap-1.5 mb-1">
                    <User className="h-3.5 w-3.5 text-orange-600" />
                    User ID
                  </span>
                  <input
                    required
                    value={userId}
                    onChange={(event) => setUserId(event.target.value)}
                    className="w-full rounded-lg border border-slate-300 p-2.5 text-sm font-semibold text-slate-950 outline-none focus:border-orange-500"
                    placeholder="Create a unique passenger ID"
                  />
                </label>
              </>
            )}

            {!isRegister && (
              <div className="rounded-lg bg-slate-100 p-1 text-xs font-bold flex">
                <button
                  type="button"
                  onClick={() => setLoginMethod("userId")}
                  className={`w-1/2 rounded-md px-3 py-2 transition-colors flex items-center justify-center gap-1 ${
                    loginMethod === "userId"
                      ? "bg-white text-orange-800 shadow-xs"
                      : "text-slate-500 hover:text-slate-800"
                  }`}
                >
                  <User className="h-3.5 w-3.5" />
                  <span>User ID</span>
                </button>
                <button
                  type="button"
                  onClick={() => setLoginMethod("phone")}
                  className={`w-1/2 rounded-md px-3 py-2 transition-colors flex items-center justify-center gap-1 ${
                    loginMethod === "phone"
                      ? "bg-white text-orange-800 shadow-xs"
                      : "text-slate-500 hover:text-slate-800"
                  }`}
                >
                  <Phone className="h-3.5 w-3.5" />
                  <span>Phone</span>
                </button>
              </div>
            )}

            {isRegister ? (
              <label className="text-xs font-bold uppercase tracking-wider text-slate-600">
                <span className="flex items-center gap-1.5 mb-1">
                  <Phone className="h-3.5 w-3.5 text-orange-600" />
                  Mobile Number
                </span>
                <input
                  required
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                  inputMode="numeric"
                  minLength={10}
                  className="w-full rounded-lg border border-slate-300 p-2.5 text-sm font-semibold text-slate-950 outline-none focus:border-orange-500"
                  placeholder="Enter 10 digit mobile number"
                />
              </label>
            ) : (
              <label className="text-xs font-bold uppercase tracking-wider text-slate-600">
                <span className="flex items-center gap-1.5 mb-1">
                  {loginMethod === "userId" ? (
                    <User className="h-3.5 w-3.5 text-orange-600" />
                  ) : (
                    <Phone className="h-3.5 w-3.5 text-orange-600" />
                  )}
                  {loginMethod === "userId" ? "User ID" : "Phone Number"}
                </span>
                <input
                  required
                  value={loginIdentifier}
                  onChange={(event) => setLoginIdentifier(event.target.value)}
                  inputMode={loginMethod === "phone" ? "numeric" : "text"}
                  minLength={loginMethod === "phone" ? 10 : 3}
                  className="w-full rounded-lg border border-slate-300 p-2.5 text-sm font-semibold text-slate-950 outline-none focus:border-orange-500"
                  placeholder={
                    loginMethod === "userId"
                      ? "Enter your passenger ID"
                      : "Enter your registered phone"
                  }
                />
              </label>
            )}

            {isRegister && (
              <label className="text-xs font-bold uppercase tracking-wider text-slate-600">
                <span className="flex items-center gap-1.5 mb-1">
                  <Mail className="h-3.5 w-3.5 text-orange-600" />
                  Email (Optional)
                </span>
                <input
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className="w-full rounded-lg border border-slate-300 p-2.5 text-sm font-semibold text-slate-950 outline-none focus:border-orange-500"
                  placeholder="user@example.com"
                />
              </label>
            )}

            <label className="text-xs font-bold uppercase tracking-wider text-slate-600">
              <span className="flex items-center gap-1.5 mb-1">
                <Lock className="h-3.5 w-3.5 text-orange-600" />
                Password
              </span>
              <input
                required
                type="password"
                minLength={4}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="w-full rounded-lg border border-slate-300 p-2.5 text-sm font-semibold text-slate-950 outline-none focus:border-orange-500"
                placeholder="Enter account password"
              />
            </label>
          </div>

          <button
            type="submit"
            className="mt-6 h-11 w-full rounded-xl bg-orange-600 text-sm font-bold text-white hover:bg-orange-700 shadow-xs transition-colors flex items-center justify-center gap-2"
          >
            {isRegister ? (
              <>
                <UserPlus className="h-4 w-4" />
                <span>Create Passenger Account</span>
              </>
            ) : (
              <>
                <LogIn className="h-4 w-4" />
                <span>Sign In</span>
              </>
            )}
          </button>

          {message && (
            <div
              className={`mt-4 rounded-xl p-3.5 text-xs font-bold ${
                isSuccess
                  ? "bg-green-50 text-green-800 border border-green-200"
                  : "bg-red-50 text-red-800 border border-red-200"
              }`}
            >
              {message}
            </div>
          )}

          <p className="mt-5 text-center text-xs text-slate-500">
            {isRegister ? "Already have an account?" : "New passenger?"}{" "}
            <Link
              to={isRegister ? "/login" : "/register"}
              className="font-bold text-orange-700 hover:text-orange-800 ml-1"
            >
              {isRegister ? "Login here" : "Register here"}
            </Link>
          </p>
        </form>
      </section>
    </main>
  );
}

export default Auth;
