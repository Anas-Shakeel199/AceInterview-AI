import { Sparkles, Terminal } from "lucide-react";
import { motion } from "framer-motion";

function InterviewDashboardPreview() {
  return (
    // max-w-xl ko max-w-2xl kar diya hai taaki component wide aur bara ho jaye
    <div className="relative mx-auto w-full max-w-2xl">
      {/* Background Soft Glow - thoda bara aur spread kiya hai */}
      <div className="absolute -inset-6 rounded-3xl bg-blue-100/70 blur-3xl -z-10" />

      {/* Main Container Card */}
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl shadow-blue-950/10">
        {/* Top Header Row */}
        <div className="flex items-center justify-between pb-5 border-b border-slate-100">
          <div className="flex items-center gap-3.5">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700 shadow-sm">
              <Terminal size={20} />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">
                System Design Interview
              </h3>
              <p className="text-xs text-slate-500">Senior Backend Engineer</p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-cyan-50 px-3.5 py-1 text-xs font-semibold text-cyan-600">
            <span className="h-2 w-2 rounded-full bg-cyan-500" />
            In Progress
          </span>
        </div>

        {/* Code Window Box - Padding aur text thora bara */}
        <div className="mt-5 overflow-hidden rounded-2xl bg-[#1e1e1e] p-5 text-sm font-mono text-slate-200 shadow-inner">
          <div className="mb-3 text-right text-xs text-slate-400 font-sans">
            JavaScript
          </div>
          <pre className="overflow-x-auto leading-relaxed">
            <code>
              <span className="text-purple-400">function</span>{" "}
              <span className="text-blue-400">findPairWithSum</span>(arr,
              targetSum) {"{\n"}
              {"  "}
              <span className="text-purple-400">const</span> seen ={" "}
              <span className="text-purple-400">new</span>{" "}
              <span className="text-yellow-400">Set</span>();{"\n\n"}
              {"  "}
              <span className="text-purple-400">for</span> (
              <span className="text-purple-400">let</span> num{" "}
              <span className="text-purple-400">of</span> arr) {"{\n"}
              {"    "}
              <span className="text-purple-400">const</span> complement =
              targetSum - num;{"\n"}
              {"    "}
              <span className="text-purple-400">if</span> (seen.
              <span className="text-blue-400">has</span>(complement)) {"{\n"}
              {"      "}
              <span className="text-purple-400">return</span> [complement, num];
              {"\n"}
              {"    "}
              {"}\n"}
              {"    "}seen.<span className="text-blue-400">add</span>(num);
              {"\n"}
              {"  "}
              {"}\n"}
              {"  "}
              <span className="text-purple-400">return</span>{" "}
              <span className="text-orange-400">null</span>;{"\n"}
              {"}"}
            </code>
          </pre>
        </div>

        {/* Bottom Metrics Row */}
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {/* Circular Score Box */}
          <div className="flex items-center gap-4 rounded-2xl bg-slate-50 p-4 border border-slate-100">
            <div className="relative flex h-14 w-14 shrink-0 items-center justify-center">
              <svg className="h-full w-full -rotate-90" viewBox="0 0 36 36">
                <path
                  className="text-slate-200"
                  strokeWidth="3.5"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <path
                  className="text-blue-600"
                  strokeDasharray="88, 100"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              </svg>
              <span className="absolute text-sm font-bold text-slate-900">
                88%
              </span>
            </div>
            <div>
              <p className="text-xs font-bold text-slate-900">Overall Score</p>
              <p className="text-[11px] text-slate-500">
                Top 12% of candidates
              </p>
            </div>
          </div>

          {/* AI Feedback Bubble */}
          <motion.div
            animate={{
              y: [0, -10, 0], // Upar aur neeche move hoga
            }}
            transition={{
              duration: 2, // Animation ki speed (3 seconds)
              repeat: Infinity, // Continuous chalta rahega
              repeatType: "reverse", // Smoothly wapas aayega
              ease: "easeInOut", // Smooth transition
            }}
            className="flex items-start gap-3 rounded-2xl bg-slate-50 p-4 border border-slate-100 shadow-sm"
          >
            <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-600 text-white shadow-sm">
              <Sparkles size={14} />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-900">AI Assistant</p>
              <p className="mt-1 text-[11px] leading-snug text-slate-600">
                "Great use of a Set for O(n) time complexity. Consider
                explaining the space complexity tradeoff."
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default InterviewDashboardPreview;
