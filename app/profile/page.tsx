import { Colors } from "@/components/Colors";
import Link from "next/link";
import { IoMdArrowBack } from "react-icons/io";
import {
  FiLogOut,
  FiMail,
  FiMapPin,
  FiCalendar,
  FiCheckCircle,
  FiEdit3,
  FiSettings,
} from "react-icons/fi";
import { auth, signOut } from "@/auth";
import { redirect } from "next/navigation";

const userProfile = {
  name: "Chinedu Okafor",
  email: "chinedu.okafor@techpulse.io",
  role: "Tech Enthusiast & Builder",
  location: "Abuja, Nigeria",
  joinedDate: "Joined September 2026",
  bio: "Exploring AI infrastructure, developer tools, and emerging startup ecosystems across Africa and beyond.",
  avatar:
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
};

export default async function ProfilePage() {
    const session = await auth()
    if (!session) {
        redirect("/auth")
    }
  return (
    <main className="min-h-dvh bg-slate-50 text-slate-900 flex flex-col justify-between">
      <div>
        {/* Top Navy Header Banner */}
        <section
          style={{ backgroundColor: Colors.blue }}
          className="text-white pt-12 pb-28"
        >
          <div className="lg:w-3/4 mx-auto max-lg:px-4 space-y-6">
            <div className="flex items-center justify-between">
              <Link
                href="/"
                className="inline-flex items-center gap-2 text-sm text-slate-300 hover:text-white transition"
              >
                <IoMdArrowBack /> Back to Home
              </Link>

              <form
                action={async () => {
                  "use server";
                  await signOut();
                }}
              >
              <button
                type="submit"
                className="inline-flex items-center gap-2 text-sm font-medium bg-white/10 hover:bg-red-500/20 text-white border border-white/15 hover:border-red-400/40 rounded-full px-5 py-2 transition cursor-pointer"
              >
                <FiLogOut style={{ color: Colors.orange }} />
                <span>Sign Out</span>
              </button>
              </form>

            </div>

            <div className="space-y-1">
              <p
                style={{ color: Colors.orange }}
                className="font-semibold uppercase tracking-wider text-xs"
              >
                Member Profile
              </p>
              <h1 className="font-bold text-3xl md:text-4xl">
                Your{" "}
                <span style={{ color: Colors.orange }} className="italic">
                  Account
                </span>
              </h1>
            </div>
          </div>
        </section>

        {/* User Data Card */}
        <section className="lg:w-3/4 mx-auto max-lg:px-4 -mt-16 pb-16">
          <div className="bg-white border border-slate-200 rounded-3xl p-6 md:p-10 shadow-xs space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              {/* Avatar & Identity */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-5">
                <img
                  src={userProfile.avatar}
                  alt={userProfile.name}
                  className="w-24 h-24 rounded-full object-cover border-4 border-slate-100 shadow-xs shrink-0"
                />
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h2
                      style={{ color: Colors.blue }}
                      className="font-bold text-2xl md:text-3xl"
                    >
                      {userProfile.name}
                    </h2>
                    <span
                      style={{
                        backgroundColor: `${Colors.orange}15`,
                        color: Colors.orange,
                      }}
                      className="inline-flex items-center gap-1 text-xs font-semibold px-3 py-1 rounded-full"
                    >
                      <FiCheckCircle /> Google Verified
                    </span>
                  </div>

                  <p className="text-slate-700 font-medium text-sm">
                    {userProfile.role}
                  </p>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500 pt-1">
                    <span className="inline-flex items-center gap-1.5">
                      <FiMail /> {userProfile.email}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <FiMapPin /> {userProfile.location}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <FiCalendar /> {userProfile.joinedDate}
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <Link
                  href="/feed"
                  style={{ backgroundColor: Colors.orange }}
                  className="text-white text-sm font-medium rounded-full px-6 py-3 inline-flex items-center gap-1.5 hover:opacity-90 transition"
                >
                  <FiEdit3 /> Write a Post
                </Link>
                <button
                  type="button"
                  style={{ borderColor: Colors.blue, color: Colors.blue }}
                  className="border text-sm font-medium rounded-full px-5 py-3 inline-flex items-center gap-1.5 hover:bg-slate-50 transition cursor-pointer"
                >
                  <FiSettings /> Edit Profile
                </button>
              </div>
            </div>

            {/* Bio */}
            <p className="text-slate-600 font-light text-base leading-relaxed max-w-3xl border-t border-slate-100 pt-6">
              {userProfile.bio}
            </p>

            {/* Sign Out Footer Row */}
            <div className="border-t border-slate-100 pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-xs text-slate-500 font-light">
                Signed in via Google as{" "}
                <span className="font-medium text-slate-700">
                  {userProfile.email}
                </span>
              </p>
            </div>
          </div>
        </section>
      </div>

      {/* Footer */}
      <footer
        style={{ backgroundColor: Colors.blue }}
        className="text-white py-12"
      >
        <div className="lg:w-3/4 mx-auto max-lg:px-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
          <span className="font-bold text-xl tracking-tight">
            Tech<span style={{ color: Colors.orange }}>pulse</span>
          </span>
          <p className="text-slate-300 font-light text-xs">
            © {new Date().getFullYear()} Techpulse. Tech never sleeps, stay
            curious.
          </p>
        </div>
      </footer>
    </main>
  );
}
