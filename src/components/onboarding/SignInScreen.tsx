import { useState } from "react";
import { Mail, Lock, Eye, EyeOff } from "lucide-react";

const SignInScreen = ({ onSignIn, onCreateAccount }: { onSignIn: () => void; onCreateAccount: () => void }) => {
  const [showPass, setShowPass] = useState(false);

  return (
    <div className="min-h-screen dc-gradient-warm flex flex-col px-8 pt-16 pb-8">
      <div className="flex-1 flex flex-col justify-center">
        <div className="text-center mb-10">
          <span className="text-3xl">🌸</span>
          <h1 className="dc-heading text-2xl font-semibold mt-3">Welcome back</h1>
          <p className="text-muted-foreground text-sm mt-2">Sign in to continue your wellness journey</p>
        </div>

        <div className="space-y-4">
          <div className="dc-glass-input rounded-xl flex items-center px-4 py-3.5 gap-3">
            <Mail size={18} className="text-dc-pink-deep opacity-60" />
            <input type="email" placeholder="Email address" className="bg-transparent outline-none flex-1 text-sm font-body placeholder:text-muted-foreground" />
          </div>

          <div className="dc-glass-input rounded-xl flex items-center px-4 py-3.5 gap-3">
            <Lock size={18} className="text-dc-pink-deep opacity-60" />
            <input type={showPass ? "text" : "password"} placeholder="Password" className="bg-transparent outline-none flex-1 text-sm font-body placeholder:text-muted-foreground" />
            <button onClick={() => setShowPass(!showPass)} className="text-dc-pink-deep opacity-60">
              {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          <button onClick={onSignIn} className="w-full dc-btn-primary text-sm mt-2">
            Sign In
          </button>

          <div className="text-center space-y-3 pt-4">
            <button className="text-xs text-dc-pink-deep font-medium tracking-wide uppercase">Forgot Password?</button>
            <p className="text-xs text-muted-foreground">
              Don't have an account?{" "}
              <button onClick={onCreateAccount} className="text-dc-pink-deep font-semibold">Create one</button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignInScreen;
