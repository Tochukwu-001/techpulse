import { Colors } from "@/components/Colors";
import Link from "next/link";
import { IoMdArrowBack } from "react-icons/io";
import { FcGoogle } from "react-icons/fc";
import { FiCheckCircle, FiZap } from "react-icons/fi";
import { auth, signIn } from "@/auth";
import { redirect } from "next/navigation";

export default async function SignInPage() {
  const session = await auth()
  // console.log(session);
  
  if(session) {
    redirect("/post")
  }

  return (
    <main className="min-h-dvh bg-slate-50 text-slate-900 flex flex-col lg:flex-row">
      {/* Left Brand / Editorial Panel */}
      <section
        style={{ backgroundColor: Colors.blue }}
        className="lg:w-1/2 text-white p-8 md:p-14 lg:p-16 flex flex-col justify-between"
      >
        <div className="flex items-center justify-between">
          <Link href="/" className="font-bold text-2xl tracking-tight">
            Tech<span style={{ color: Colors.orange }}>pulse</span>
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm text-slate-300 hover:text-white transition"
          >
            <IoMdArrowBack /> Home
          </Link>
        </div>

        <div className="my-12 lg:my-0 space-y-6 max-w-lg">
          <div
            style={{
              backgroundColor: `${Colors.orange}20`,
              color: Colors.orange,
            }}
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider px-3.5 py-1.5 rounded-full"
          >
            <FiZap /> Member Access
          </div>

          <h1 className="font-bold text-3xl md:text-5xl leading-tight">
            Tech never sleeps,{" "}
            <span style={{ color: Colors.orange }} className="italic">
              stay curious!
            </span>
          </h1>

          <p className="text-slate-300 font-light text-lg leading-relaxed">
            Sign in to sync your reading history, bookmark deep dives, and get
            personalized briefings on AI, startups, and emerging hardware.
          </p>

          <ul className="space-y-3 pt-2 text-sm text-slate-200 font-light">
            <li className="flex items-center gap-2.5">
              <FiCheckCircle
                style={{ color: Colors.orange }}
                className="shrink-0 text-base"
              />
              <span>
                Save stories and track your reading progress across devices
              </span>
            </li>
            <li className="flex items-center gap-2.5">
              <FiCheckCircle
                style={{ color: Colors.orange }}
                className="shrink-0 text-base"
              />
              <span>Curate custom feeds by topic and regional tech hubs</span>
            </li>
            <li className="flex items-center gap-2.5">
              <FiCheckCircle
                style={{ color: Colors.orange }}
                className="shrink-0 text-base"
              />
              <span>Early access to weekly founder & AI research digests</span>
            </li>
          </ul>
        </div>

        <div className="pt-6 border-t border-white/10 text-xs text-slate-400 flex items-center justify-between">
          <p>© {new Date().getFullYear()} Techpulse</p>
          <p>Stories & insights shaping the future.</p>
        </div>
      </section>

      {/* Right Sign-In UI Panel */}
      <section className="lg:w-1/2 flex items-center justify-center p-6 sm:p-12 bg-white">
        <div className="w-full max-w-md space-y-8">
          <div className="space-y-2">
            <h2 style={{ color: Colors.blue }} className="font-bold text-3xl">
              Welcome back
            </h2>
            <p className="text-slate-600 font-light text-sm">
              Sign in with your Google account to continue reading on Techpulse.
            </p>
          </div>

          {/* Google Auth UI Button */}
          <form
            action={async () => {
              "use server";
              await signIn("google");
            }}
          >
            <button
              type="submit"
              className="w-full bg-white border border-slate-300 hover:bg-slate-50 text-slate-800 font-medium rounded-full px-6 py-3.5 flex items-center justify-center gap-3 transition shadow-xs cursor-pointer"
            >
              <FcGoogle className="text-2xl shrink-0" />
              <span>Continue with Google</span>
            </button>
          </form>

          <p className="text-center text-xs text-slate-400 font-light">
            By continuing, you agree to Techpulse&apos;s Terms of Service and
            Privacy Policy.
          </p>
        </div>
      </section>
    </main>
  );
}
