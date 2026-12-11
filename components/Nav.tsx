"use client";
import Image from "next/image";
import Link from "next/link";
import { FiUser } from "react-icons/fi";
import { Colors } from "./Colors";
import { CgMenuRightAlt } from "react-icons/cg";
import { AiOutlineClose } from "react-icons/ai";
import { useState } from "react";
import { useSession } from "next-auth/react";

export default function Nav() {
  const { data: session } = useSession();

  const [navOpen, setNavOpen] = useState(false);

  const navItems = [
    { name: "Home", url: "/" },
    { name: "History", url: "/history" },
    { name: "Locations", url: "/locations" },
    { name: "Feed", url: "/feed" },
    { name: "Make Post", url: "/post" },
  ];

  const userAvatar = session?.user?.image ?? "/logo.png";
  const userAlt = session?.user?.name
    ? session.user.name.slice(0, 2).toUpperCase()
    : "User avatar";

  return (
    <nav className="flex items-center justify-between px-6 py-3 shadow-md sticky top-0 bg-white z-50">
      <Link href={"/"} className="flex items-center gap-1 z-40">
        <Image
          src={"/logo.png"}
          alt="techpulse logo"
          width={500}
          height={500}
          className="w-7 h-7"
        />
        <p className="text-lg">Techpulse</p>
      </Link>

      <div className="flex items-center gap-5 max-md:hidden">
        <div className="flex items-center gap-5 text-lg">
          {navItems.map((item, i) => (
            <Link href={item.url} key={i}>
              {item.name}
            </Link>
          ))}
        </div>

        {session?.user ? (
          <Link href={"/profile"} className="shrink-0">
            <img
              src={userAvatar}
              alt={userAlt}
              className="w-10 h-10 rounded-full object-cover"
            />
          </Link>
        ) : (
          <Link
            href={"/auth"}
            className="flex items-center gap-1 text-lg text-white rounded-full px-6 py-2"
            style={{ backgroundColor: Colors.orange }}
          >
            Sign In <FiUser />
          </Link>
        )}
      </div>

      <button
        onClick={() => setNavOpen(!navOpen)}
        className="text-2xl md:hidden z-40"
      >
        {navOpen ? <AiOutlineClose /> : <CgMenuRightAlt />}
      </button>

      <div
        className={`md:hidden bg-white h-dvh w-full absolute top-0 left-0 pt-20 flex-col items-center gap-8 px-10 ${navOpen ? "flex" : "hidden"}`}
      >
        {navItems.map((item, i) => (
          <Link
            href={item.url}
            key={i}
            onClick={() => setNavOpen(false)}
          >
            {item.name}
          </Link>
        ))}

        {session?.user ? (
          <Link
            href={"/profile"}
            onClick={() => setNavOpen(false)}
            className="flex items-center gap-3 text-lg font-medium"
          >
            <img
              src={userAvatar}
              alt={userAlt}
              className="w-10 h-10 rounded-full object-cover"
            />
            <span>{session.user.name ?? "Profile"}</span>
          </Link>
        ) : (
          <Link
            href={"/auth"}
            onClick={() => setNavOpen(false)}
            className="flex items-center gap-1 text-lg text-white rounded-full w-full justify-center py-2"
            style={{ backgroundColor: Colors.orange }}
          >
            Sign In <FiUser />
          </Link>
        )}
      </div>
    </nav>
  );
}