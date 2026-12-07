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
  // console.log(session);

  const [navOpen, setNavOpen] = useState(false);

  const navItems = [
    { name: "Home", url: "/" },
    { name: "History", url: "/history" },
    { name: "Locations", url: "/locations" },
    { name: "Feed", url: "/feed" },
    { name: "Make Post", url: "/post" },
  ];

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

        {session ? (
          <img
            src={session?.user?.image}
            alt={session?.user?.name?.slice(0, 2).toUpperCase()}
            className="w-10 h-10 rounded-full"
          />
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
          <Link href={item.url} key={i}>
            {item.name}
          </Link>
        ))}

        <Link
          href={"/auth"}
          className="flex items-center gap-1 text-lg text-white rounded-full w-full justify-center py-2"
          style={{ backgroundColor: Colors.orange }}
        >
          Sign In <FiUser />
        </Link>
      </div>
    </nav>
  );
}
