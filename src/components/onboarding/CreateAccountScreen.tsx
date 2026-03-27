import { Mail, Lock, User, ArrowLeft } from "lucide-react";

const CreateAccountScreen = ({ onSubmit, onBack }: { onSubmit: () => void; onBack: () => void }) => (
  <div className="min-h-screen dc-gradient-warm flex flex-col px-8 pt-12 pb-8">
    <button onClick={onBack} className="self-start mb-6 text-dc-pink-deep">
      <ArrowLeft size={20} />
    </button>

    <div className="text-center mb-8">
      <h1 className="dc-heading text-2xl font-semibold">Create your account <span className="text-lg">✨</span></h1>
      <p className="text-muted-foreground text-sm mt-2">Start your wellness journey today</p>
    </div>

    <div className="space-y-3.5">
      {[
        { icon: <User size={18} />, placeholder: "Full Name", type: "text" },
        { icon: <Mail size={18} />, placeholder: "Email", type: "email" },
        { icon: <Lock size={18} />, placeholder: "Password (min. 6 characters)", type: "password" },
        { icon: <Lock size={18} />, placeholder: "Confirm Password", type: "password" },
      ].map((field, i) => (
        <div key={i} className="dc-glass-input rounded-xl flex items-center px-4 py-3.5 gap-3">
          <span className="text-dc-pink-deep opacity-60">{field.icon}</span>
          <input type={field.type} placeholder={field.placeholder} className="bg-transparent outline-none flex-1 text-sm font-body placeholder:text-muted-foreground" />
        </div>
      ))}

      <button onClick={onSubmit} className="w-full dc-btn-primary text-sm mt-4">
        Create Account
      </button>
    </div>
  </div>
);

export default CreateAccountScreen;
