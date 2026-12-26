import { useState } from "react";
import { Navigate, useLocation } from "react-router";
import Button from "../components/Button";
import Input from "../components/Input";
import { useAuth } from "../contexts/AuthContext";
import { useToast } from "../contexts/ToastContext";
import { logIn, signUp } from "../lib/auth";

const errorMessages = {
  "auth/invalid-credential": "이메일 또는 비밀번호가 맞지 않습니다.",
  "auth/email-already-in-use": "이미 가입된 이메일입니다.",
  "auth/weak-password": "비밀번호는 6자 이상이어야 합니다.",
  "auth/invalid-email": "이메일 형식이 올바르지 않습니다.",
};

function LoginPage() {
  const { user } = useAuth();
  const location = useLocation();
  const showToast = useToast();
  const [mode, setMode] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const isLogin = mode === "login";
  const from = location.state?.from ?? "/reviews";

  if (user) return <Navigate to={from} replace />;

  async function handleSubmit(e) {
    e.preventDefault();
    if (!email.trim() || !password) {
      setError("이메일과 비밀번호를 입력하세요.");
      return;
    }

    setError("");
    setSubmitting(true);
    try {
      if (isLogin) await logIn(email, password);
      else await signUp(email, password);
      showToast(isLogin ? "로그인했습니다." : "회원가입이 완료되었습니다.");
    } catch (err) {
      setError(errorMessages[err.code] ?? "요청에 실패했습니다. 다시 시도하세요.");
      setSubmitting(false);
    }
  }

  function toggleMode() {
    setMode(isLogin ? "signup" : "login");
    setError("");
  }

  return (
    <div>
      <div className="page-header">
        <h1>{isLogin ? "로그인" : "회원가입"}</h1>
      </div>
      <form className="panel" onSubmit={handleSubmit}>
        {error && <p className="form-error">{error}</p>}
        <Input label="이메일" type="email" value={email} onChange={setEmail} />
        <Input label="비밀번호" type="password" value={password} onChange={setPassword} />
        <div className="form-actions">
          <Button type="submit" variant="primary" disabled={submitting}>
            {submitting ? "처리 중..." : isLogin ? "로그인" : "회원가입"}
          </Button>
        </div>
        <p className="auth-switch">
          {isLogin ? "아직 계정이 없나요?" : "이미 계정이 있나요?"}{" "}
          <button type="button" className="link-button" onClick={toggleMode}>
            {isLogin ? "회원가입" : "로그인"}
          </button>
        </p>
      </form>
    </div>
  );
}

export default LoginPage;