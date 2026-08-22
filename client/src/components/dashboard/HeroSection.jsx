import { ArrowRight, Sparkles } from "lucide-react";
import { useNavigate } from "react-router-dom";

import loginImage from "../../assets/images/login.png";

import Card from "../ui/Card";

const HeroSection = () => {
  const navigate = useNavigate();

  return (
    <Card className="overflow-hidden border-0 bg-gradient-to-r from-blue-600 to-cyan-500 p-0 shadow-sm">
      <div className="grid min-h-[220px] md:grid-cols-2">
        {/* Content */}
        <div className="flex flex-col justify-center p-6 text-white sm:p-8">
          <div className="mb-4 flex w-fit items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 text-xs font-medium backdrop-blur-sm">
            <Sparkles className="h-3.5 w-3.5" />
            AI Powered
          </div>

          <h1 className="max-w-md text-5xl font-bold tracking-tight sm:text-6xl">
            Ready for your next interview?
          </h1>

          <p className="mt-3 max-w-lg text-sm leading-6 text-blue-50">
            Create a new AI-powered mock interview and receive personalized
            feedback to improve your interview skills.
          </p>

          <button
            type="button"
            onClick={() => navigate("/interviews/create")}
            className="mt-6 inline-flex w-fit items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-blue-600 shadow-sm transition hover:bg-blue-50"
          >
            Create Interview
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        
        {/* Illustration */}
        <div className="relative hidden min-h-[320px] items-center justify-center p-6 md:flex">
          <div className="absolute inset-0 bg-white/5" />

          <div className="relative flex h-full w-full max-w-sm items-center justify-center overflow-hidden rounded-2xl bg-white/10 p-4 backdrop-blur-sm">
            <img
              src={loginImage}
              alt="AI Interview Coach"
              className="h-full max-h-[330px] w-full object-contain drop-shadow-xl rounded-2xl"
            />
          </div>
        </div>
      </div>
    </Card>
  );
};

export default HeroSection;
