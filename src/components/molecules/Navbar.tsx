"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import Logo from "../atoms/Logo";
import NavLink from "../atoms/NavLink";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { LogOut, User, ShieldCheck } from "lucide-react";

const menuVariants: Variants = {
  closed: {
    opacity: 0,
    x: "100%",
    transition: {
      duration: 0.3,
      ease: [0.43, 0.13, 0.23, 0.96],
    },
  },
  open: {
    opacity: 1,
    x: "0%",
    transition: {
      duration: 0.4,
      ease: [0.43, 0.13, 0.23, 0.96],
    },
  },
};

const linkVariants: Variants = {
  closed: {
    opacity: 0,
    x: 20,
  },
  open: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.4,
      ease: [0.43, 0.13, 0.23, 0.96],
    },
  },
};

const overlayVariants: Variants = {
  closed: { opacity: 0 },
  open: { opacity: 1 },
};

const dropdownVariants: Variants = {
  closed: {
    opacity: 0,
    scale: 0.95,
    y: -10,
    transition: {
      duration: 0.2,
    },
  },
  open: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.2,
    },
  },
};

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [showDropdown, setShowDropdown] = useState(false);

  const { user, logout } = useAuth();
  const router = useRouter();

  useEffect(() => {
    const controlNavbar = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY < 10) {
        setIsVisible(true);
      } else if (currentScrollY < lastScrollY) {
        setIsVisible(true);
      } else if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false);
        setIsMenuOpen(false);
        setShowDropdown(false);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", controlNavbar, { passive: true });
    return () => window.removeEventListener("scroll", controlNavbar);
  }, [lastScrollY]);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "unset";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMenuOpen]);

  const handleLogout = () => {
    logout();
    setIsMenuOpen(false);
    setShowDropdown(false);
  };

  return (
    <>
      <motion.nav
        initial={{ y: 0 }}
        animate={{
          y: isVisible ? 0 : -100,
        }}
        transition={{
          duration: 0.3,
          ease: [0.43, 0.13, 0.23, 0.96],
        }}
        className="fixed top-0 left-0 w-full z-50 px-6 py-6 md:px-12 flex justify-between items-center backdrop-blur-md bg-neutral-900/95"
        style={{
          borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
        }}
      >
        {/* LOGO */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.2 }} className="flex items-center z-50">
          <NavLink href="/">
            <Logo />
          </NavLink>
        </motion.div>

        {/* DESKTOP NAV & AVATAR */}
        <div className="flex items-center gap-8">
          {user ? (
            <>
              <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.3 }} className="hidden md:flex gap-6">
                <NavLink className="text-white hover:scale-105" href="/inbox">
                  Inbox
                </NavLink>
                <NavLink className="text-white hover:scale-105" href="/booking">
                  Bookings
                </NavLink>
                <NavLink className="text-white hover:scale-105" href="/showcase">
                  Showcase
                </NavLink>
              </motion.div>

              {/* Desktop Avatar with Dropdown */}
              <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.4, delay: 0.4 }} className="hidden md:block relative">
                <Avatar className="cursor-pointer border-2 border-neutral-700 hover:border-neutral-400 transition-all" onClick={() => setShowDropdown(!showDropdown)}>
                  <AvatarImage src={user.avatar} />
                  <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                </Avatar>

                {/* Dropdown Menu */}
                <AnimatePresence>
                  {showDropdown && (
                    <motion.div variants={dropdownVariants} initial="closed" animate="open" exit="closed" className="absolute right-0 mt-2 w-64 bg-neutral-900 border border-neutral-700 rounded-xl shadow-2xl overflow-hidden">
                      <div className="p-4 border-b border-neutral-800">
                        <p className="text-white font-semibold">{user.name}</p>
                        <p className="text-neutral-400 text-sm">{user.email}</p>
                        {user.isAdmin && (
                          <span className="inline-flex items-center gap-1 mt-2 px-2 py-1 bg-red-500/10 border border-red-500/20 text-red-400 rounded-full text-xs font-medium">
                            <ShieldCheck className="w-3 h-3" />
                            Administrator
                          </span>
                        )}
                      </div>
                      <div className="p-2">
                        <button
                          onClick={() => {
                            router.push("/profile");
                            setShowDropdown(false);
                          }}
                          className="w-full flex items-center gap-3 px-4 py-3 text-white hover:bg-neutral-800 rounded-lg transition-all"
                        >
                          <User className="w-5 h-5" />
                          <span>My Profile</span>
                        </button>

                        {/* Admin Dashboard Button - Only for Admin */}
                        {user.isAdmin && (
                          <button
                            onClick={() => {
                              router.push("/admin");
                              setShowDropdown(false);
                            }}
                            className="w-full flex items-center gap-3 px-4 py-3 text-red-400 hover:bg-red-500/10 rounded-lg transition-all"
                          >
                            <ShieldCheck className="w-5 h-5" />
                            <span>Admin Dashboard</span>
                          </button>
                        )}

                        <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-3 text-red-400 hover:bg-red-500/10 rounded-lg transition-all">
                          <LogOut className="w-5 h-5" />
                          <span>Sign Out</span>
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </>
          ) : (
            <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.4, delay: 0.4 }} className="hidden md:flex gap-4">
              <button onClick={() => router.push("/login")} className="px-6 py-2.5 text-white hover:bg-neutral-800 rounded-xl transition-all font-medium">
                Login
              </button>
              <button onClick={() => router.push("/register")} className="px-6 py-2.5 bg-orange-500 text-white hover:bg-orange-600 rounded-xl transition-all font-medium">
                Sign Up
              </button>
            </motion.div>
          )}

          {/* HAMBURGER BUTTON */}
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 0.4 }}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden relative w-10 h-10 flex flex-col items-center justify-center gap-1.5 z-50 group"
            aria-label="Toggle menu"
          >
            <motion.span
              animate={{
                rotate: isMenuOpen ? 45 : 0,
                y: isMenuOpen ? 8 : 0,
              }}
              transition={{ duration: 0.3, ease: [0.43, 0.13, 0.23, 0.96] }}
              className="w-6 h-0.5 bg-white block rounded-full group-hover:bg-neutral-300 transition-colors"
            />
            <motion.span
              animate={{
                opacity: isMenuOpen ? 0 : 1,
                x: isMenuOpen ? -10 : 0,
              }}
              transition={{ duration: 0.2 }}
              className="w-6 h-0.5 bg-white block rounded-full group-hover:bg-neutral-300 transition-colors"
            />
            <motion.span
              animate={{
                rotate: isMenuOpen ? -45 : 0,
                y: isMenuOpen ? -8 : 0,
              }}
              transition={{ duration: 0.3, ease: [0.43, 0.13, 0.23, 0.96] }}
              className="w-6 h-0.5 bg-white block rounded-full group-hover:bg-neutral-300 transition-colors"
            />
          </motion.button>
        </div>
      </motion.nav>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div
              variants={overlayVariants}
              initial="closed"
              animate="open"
              exit="closed"
              transition={{ duration: 0.3 }}
              className="fixed inset-0 bg-neutral-950/70 backdrop-blur-sm z-40 md:hidden"
              onClick={() => setIsMenuOpen(false)}
            />

            <motion.div
              variants={menuVariants}
              initial="closed"
              animate="open"
              exit="closed"
              className="fixed top-0 right-0 h-screen w-[85%] max-w-sm bg-neutral-950 z-40 md:hidden shadow-2xl"
              style={{
                borderLeft: "1px solid rgba(255, 255, 255, 0.08)",
              }}
            >
              <div className="flex flex-col h-full pt-24 px-8">
                {user ? (
                  <>
                    {/* Profile Section */}
                    <motion.div
                      variants={linkVariants}
                      initial="closed"
                      animate="open"
                      transition={{ delay: 0.1 }}
                      className="flex items-center gap-4 pb-8 border-b border-neutral-800 mb-8 cursor-pointer hover:opacity-80 transition-opacity"
                      onClick={() => {
                        router.push("/profile");
                        setIsMenuOpen(false);
                      }}
                    >
                      <Avatar className="w-14 h-14 border-2 border-neutral-700">
                        <AvatarImage src={user.avatar} />
                        <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-white font-semibold text-lg">{user.name}</p>
                        <p className="text-neutral-400 text-sm">{user.email}</p>
                        {user.isAdmin && (
                          <span className="inline-flex items-center gap-1 mt-1 px-2 py-0.5 bg-red-500/10 border border-red-500/20 text-red-400 rounded-full text-xs font-medium">
                            <ShieldCheck className="w-3 h-3" />
                            Admin
                          </span>
                        )}
                      </div>
                    </motion.div>

                    {/* Navigation Links */}
                    <nav className="flex flex-col gap-2">
                      {[
                        { href: "/inbox", label: "Inbox" },
                        { href: "/booking", label: "Bookings" },
                        { href: "/showcase", label: "Showcase" },
                      ].map((link, i) => (
                        <motion.div key={link.label} variants={linkVariants} initial="closed" animate="open" transition={{ delay: 0.2 + i * 0.1 }}>
                          <NavLink href={link.href} className="block py-4 px-4 text-xl font-medium text-white hover:bg-neutral-800/50 rounded-lg transition-all duration-300 hover:pl-6" onClick={() => setIsMenuOpen(false)}>
                            {link.label}
                          </NavLink>
                        </motion.div>
                      ))}

                      {/* Admin Dashboard Link - Mobile - Only for Admin */}
                      {user.isAdmin && (
                        <motion.div variants={linkVariants} initial="closed" animate="open" transition={{ delay: 0.5 }}>
                          <NavLink
                            href="/admin"
                            className="block py-4 px-4 text-xl font-medium text-red-400 hover:bg-red-500/10 rounded-lg transition-all duration-300 hover:pl-6 flex items-center gap-3"
                            onClick={() => setIsMenuOpen(false)}
                          >
                            <ShieldCheck className="w-5 h-5" />
                            Admin Dashboard
                          </NavLink>
                        </motion.div>
                      )}
                    </nav>

                    {/* Sign Out */}
                    <motion.div variants={linkVariants} initial="closed" animate="open" transition={{ delay: 0.6 }} className="mt-auto pb-12 pt-8 border-t border-neutral-800">
                      <button onClick={handleLogout} className="w-full py-4 bg-red-500 text-white rounded-xl font-bold hover:bg-red-600 transition-all active:scale-95">
                        Sign Out
                      </button>
                    </motion.div>
                  </>
                ) : (
                  <>
                    <motion.div variants={linkVariants} initial="closed" animate="open" transition={{ delay: 0.1 }} className="space-y-4">
                      <button
                        onClick={() => {
                          router.push("/login");
                          setIsMenuOpen(false);
                        }}
                        className="w-full py-4 bg-neutral-800 text-white rounded-xl font-bold hover:bg-neutral-700 transition-all active:scale-95"
                      >
                        Login
                      </button>
                      <button
                        onClick={() => {
                          router.push("/register");
                          setIsMenuOpen(false);
                        }}
                        className="w-full py-4 bg-orange-500 text-white rounded-xl font-bold hover:bg-orange-600 transition-all active:scale-95"
                      >
                        Sign Up
                      </button>
                    </motion.div>
                  </>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
