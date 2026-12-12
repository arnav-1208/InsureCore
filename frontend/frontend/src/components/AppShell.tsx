"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Shield, LayoutDashboard, FileText, ClipboardList, Users,
  Wallet, ChartNoAxesCombined, Settings, LogOut, LifeBuoy
} from "lucide-react";
import { logout } from "@/lib/api";

const links = [
  ["Overview", "/dashboard", LayoutDashboard],
  ["My Policies", "/policies", Shield],
  ["Quotes", "/quotes", FileText],
  ["Claims", "/claims", ClipboardList],
  ["Customers", "/customers", Users],
  ["Payments", "/payments", Wallet],
  ["Analytics", "/analytics", ChartNoAxesCombined],
  ["Support", "/support", LifeBuoy],
  ["Settings", "/settings", Settings]
];

type User = {
  name: string;
  role: string;
};

const defaultUser: User = {
  name: "Demo User",
  role: "policyholder"
};

export default function AppShell({
  children
}: {
  children: React.ReactNode;
}) {
  const path = usePathname();
  const [user, setUser] = useState<User>(defaultUser);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("insurecore_user");

      if (saved) {
        const parsed = JSON.parse(saved);

        setUser({
          name: parsed.name || defaultUser.name,
          role: parsed.role || defaultUser.role
        });
      }
    } catch (error) {
      console.error("Unable to load user profile:", error);
    }
  }, []);

  return (
    <div className="shell">
      <aside className="sidebar">
        <div className="brand">
          Insure<span>Core.</span>
        </div>

        <div className="nav">
          <div className="navlabel">WORKSPACE</div>

          {links.map(([label, href, Icon]: any) => (
            <Link
              key={href}
              className={path === href ? "active" : ""}
              href={href}
            >
              <Icon size={17} />
              <span>{label}</span>
            </Link>
          ))}

          <div className="navlabel">ACCOUNT</div>

          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              logout();
            }}
          >
            <LogOut size={17} />
            <span>Sign out</span>
          </a>
        </div>
      </aside>

      <section className="main">
        <header className="topbar">
          <div>
            <b>Good day, {user.name.split(" ")[0] || "there"}</b>
            <br />
            <small>Insurance operations workspace</small>
          </div>

          <div className="userpill">
            <div className="avatar">
              {(user.name || "D").slice(0, 1).toUpperCase()}
            </div>

            <div>
              <b>{user.name}</b>
              <br />
              <small>{user.role}</small>
            </div>
          </div>
        </header>

        <main className="content">{children}</main>
      </section>
    </div>
  );
}
