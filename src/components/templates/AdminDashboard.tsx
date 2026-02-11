"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Users, Calendar, Camera, TrendingUp, Search, Filter, MoreVertical, CheckCircle, XCircle, Clock, Eye, Edit, Trash2, Download, Plus } from "lucide-react";

// Types
interface User {
  id: string;
  name: string;
  email: string;
  nim: string;
  phone: string;
  major: string;
  joinedDate: string;
  status: "active" | "inactive";
  totalBookings: number;
}

interface Booking {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  item: string;
  category: string;
  startDate: string;
  endDate: string;
  status: "pending" | "approved" | "active" | "completed" | "cancelled";
  total: number;
  isStudent: boolean;
}

// Mock Data
const mockUsers: User[] = [
  {
    id: "1",
    name: "Mochamad Irfan Hidayat",
    email: "mochamadirfan@gmail.com",
    nim: "202110370311289",
    phone: "081234567890",
    major: "Teknik Informatika",
    joinedDate: "15 Jan 2026",
    status: "active",
    totalBookings: 12,
  },
  {
    id: "2",
    name: "Pria Sawit",
    email: "nyawitnihorang@gmail.com",
    nim: "202110370311290",
    phone: "082345678901",
    major: "Desain Komunikasi Visual",
    joinedDate: "18 Jan 2026",
    status: "active",
    totalBookings: 8,
  },
  {
    id: "3",
    name: "Siti Nurhaliza",
    email: "siti.nurhaliza@gmail.com",
    nim: "202110370311291",
    phone: "083456789012",
    major: "Fotografi",
    joinedDate: "20 Jan 2026",
    status: "active",
    totalBookings: 15,
  },
  {
    id: "4",
    name: "Budi Santoso",
    email: "budi.santoso@gmail.com",
    nim: "202110370311292",
    phone: "084567890123",
    major: "Broadcasting",
    joinedDate: "22 Jan 2026",
    status: "inactive",
    totalBookings: 3,
  },
];

const mockBookings: Booking[] = [
  {
    id: "BK001",
    userId: "1",
    userName: "Mochamad Irfan Hidayat",
    userEmail: "mochamadirfan@gmail.com",
    item: "Canon EOS R6 Mark II",
    category: "Kamera",
    startDate: "28 Jan 2026",
    endDate: "30 Jan 2026",
    status: "active",
    total: 0,
    isStudent: true,
  },
  {
    id: "BK002",
    userId: "2",
    userName: "Pria Sawit",
    userEmail: "nyawitnihorang@gmail.com",
    item: "Lab Fotografi Premium",
    category: "Lab Foto",
    startDate: "29 Jan 2026",
    endDate: "29 Jan 2026",
    status: "pending",
    total: 0,
    isStudent: true,
  },
  {
    id: "BK003",
    userId: "3",
    userName: "Siti Nurhaliza",
    userEmail: "siti.nurhaliza@gmail.com",
    item: "Sony A7 IV + Lensa 24-70mm",
    category: "Kamera",
    startDate: "25 Jan 2026",
    endDate: "27 Jan 2026",
    status: "completed",
    total: 0,
    isStudent: true,
  },
  {
    id: "BK004",
    userId: "4",
    userName: "Budi Santoso",
    userEmail: "budi.santoso@gmail.com",
    item: "Fotografer Professional",
    category: "Fotografer",
    startDate: "30 Jan 2026",
    endDate: "31 Jan 2026",
    status: "approved",
    total: 2000000,
    isStudent: false,
  },
];

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<"dashboard" | "users" | "bookings">("dashboard");
  const [users, setUsers] = useState<User[]>(mockUsers);
  const [bookings, setBookings] = useState<Booking[]>(mockBookings);
  const [searchQuery, setSearchQuery] = useState("");

  // Statistics
  const stats = {
    totalUsers: users.length,
    activeUsers: users.filter((u) => u.status === "active").length,
    totalBookings: bookings.length,
    activeBookings: bookings.filter((b) => b.status === "active").length,
    pendingBookings: bookings.filter((b) => b.status === "pending").length,
    completedBookings: bookings.filter((b) => b.status === "completed").length,
  };

  const getStatusBadge = (status: string) => {
    const styles = {
      pending: "bg-yellow-500/10 border-yellow-500/20 text-yellow-400",
      approved: "bg-blue-500/10 border-blue-500/20 text-blue-400",
      active: "bg-green-500/10 border-green-500/20 text-green-400",
      completed: "bg-gray-500/10 border-gray-500/20 text-gray-400",
      cancelled: "bg-red-500/10 border-red-500/20 text-red-400",
    };

    const labels = {
      pending: "Menunggu",
      approved: "Disetujui",
      active: "Aktif",
      completed: "Selesai",
      cancelled: "Dibatalkan",
    };

    return <span className={`px-3 py-1 rounded-full text-xs font-medium border ${styles[status as keyof typeof styles]}`}>{labels[status as keyof typeof labels]}</span>;
  };

  const updateBookingStatus = (bookingId: string, newStatus: Booking["status"]) => {
    setBookings(bookings.map((b) => (b.id === bookingId ? { ...b, status: newStatus } : b)));
  };

  const deleteBooking = (bookingId: string) => {
    if (confirm("Yakin ingin menghapus booking ini?")) {
      setBookings(bookings.filter((b) => b.id !== bookingId));
    }
  };

  const updateUserStatus = (userId: string, newStatus: "active" | "inactive") => {
    setUsers(users.map((u) => (u.id === userId ? { ...u, status: newStatus } : u)));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-950 via-neutral-900 to-neutral-950 pt-24 pb-20 px-4">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Admin Dashboard</h1>
          <p className="text-neutral-400">Kelola pengguna dan booking sistem sewa lab foto</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-8 overflow-x-auto">
          <button
            onClick={() => setActiveTab("dashboard")}
            className={`px-6 py-3 rounded-xl font-medium transition-all whitespace-nowrap ${activeTab === "dashboard" ? "bg-orange-500 text-white" : "bg-neutral-800/50 text-neutral-400 hover:bg-neutral-700/50"}`}
          >
            <TrendingUp className="w-4 h-4 inline mr-2" />
            Dashboard
          </button>
          <button
            onClick={() => setActiveTab("users")}
            className={`px-6 py-3 rounded-xl font-medium transition-all whitespace-nowrap ${activeTab === "users" ? "bg-orange-500 text-white" : "bg-neutral-800/50 text-neutral-400 hover:bg-neutral-700/50"}`}
          >
            <Users className="w-4 h-4 inline mr-2" />
            Pengguna ({users.length})
          </button>
          <button
            onClick={() => setActiveTab("bookings")}
            className={`px-6 py-3 rounded-xl font-medium transition-all whitespace-nowrap ${activeTab === "bookings" ? "bg-orange-500 text-white" : "bg-neutral-800/50 text-neutral-400 hover:bg-neutral-700/50"}`}
          >
            <Calendar className="w-4 h-4 inline mr-2" />
            Booking ({bookings.length})
          </button>
        </div>

        {/* Dashboard Tab */}
        {activeTab === "dashboard" && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-neutral-800/50 backdrop-blur-sm rounded-xl border border-neutral-700/50 p-6">
                <div className="flex items-center justify-between mb-4">
                  <Users className="w-8 h-8 text-blue-400" />
                  <span className="text-xs text-neutral-500">Total</span>
                </div>
                <h3 className="text-3xl font-bold text-white mb-1">{stats.totalUsers}</h3>
                <p className="text-neutral-400 text-sm">Total Pengguna</p>
                <p className="text-green-400 text-xs mt-2">{stats.activeUsers} aktif</p>
              </div>

              <div className="bg-neutral-800/50 backdrop-blur-sm rounded-xl border border-neutral-700/50 p-6">
                <div className="flex items-center justify-between mb-4">
                  <Calendar className="w-8 h-8 text-orange-400" />
                  <span className="text-xs text-neutral-500">Total</span>
                </div>
                <h3 className="text-3xl font-bold text-white mb-1">{stats.totalBookings}</h3>
                <p className="text-neutral-400 text-sm">Total Booking</p>
                <p className="text-blue-400 text-xs mt-2">{stats.activeBookings} sedang berlangsung</p>
              </div>

              <div className="bg-neutral-800/50 backdrop-blur-sm rounded-xl border border-neutral-700/50 p-6">
                <div className="flex items-center justify-between mb-4">
                  <Clock className="w-8 h-8 text-yellow-400" />
                  <span className="text-xs text-neutral-500">Pending</span>
                </div>
                <h3 className="text-3xl font-bold text-white mb-1">{stats.pendingBookings}</h3>
                <p className="text-neutral-400 text-sm">Menunggu Persetujuan</p>
                <p className="text-yellow-400 text-xs mt-2">Butuh review</p>
              </div>

              <div className="bg-neutral-800/50 backdrop-blur-sm rounded-xl border border-neutral-700/50 p-6">
                <div className="flex items-center justify-between mb-4">
                  <CheckCircle className="w-8 h-8 text-green-400" />
                  <span className="text-xs text-neutral-500">Selesai</span>
                </div>
                <h3 className="text-3xl font-bold text-white mb-1">{stats.completedBookings}</h3>
                <p className="text-neutral-400 text-sm">Booking Selesai</p>
                <p className="text-green-400 text-xs mt-2">Bulan ini</p>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-neutral-800/50 backdrop-blur-sm rounded-xl border border-neutral-700/50 p-6">
              <h3 className="text-xl font-bold text-white mb-4">Aktivitas Terbaru</h3>
              <div className="space-y-4">
                {bookings.slice(0, 5).map((booking) => (
                  <div key={booking.id} className="flex items-center justify-between p-4 bg-neutral-700/30 rounded-xl">
                    <div className="flex items-center gap-4">
                      <Camera className="w-10 h-10 text-orange-400 p-2 bg-orange-500/10 rounded-lg" />
                      <div>
                        <p className="text-white font-medium">{booking.userName}</p>
                        <p className="text-neutral-400 text-sm">{booking.item}</p>
                        <p className="text-neutral-500 text-xs">{booking.startDate}</p>
                      </div>
                    </div>
                    {getStatusBadge(booking.status)}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* Users Tab */}
        {activeTab === "users" && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="bg-neutral-800/50 backdrop-blur-sm rounded-xl border border-neutral-700/50 overflow-hidden">
              {/* Search Bar */}
              <div className="p-6 border-b border-neutral-700/50">
                <div className="flex gap-4">
                  <div className="relative flex-1">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-500" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Cari pengguna..."
                      className="w-full pl-12 pr-4 py-3 bg-neutral-700/50 border border-neutral-600 rounded-xl text-white placeholder:text-neutral-500 focus:outline-none focus:border-orange-500"
                    />
                  </div>
                  <button className="px-6 py-3 bg-orange-500 text-white rounded-xl hover:bg-orange-600 transition-all font-medium">
                    <Plus className="w-5 h-5 inline mr-2" />
                    Tambah User
                  </button>
                </div>
              </div>

              {/* Users Table */}
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-neutral-700/30">
                    <tr>
                      <th className="px-6 py-4 text-left text-xs font-medium text-neutral-400 uppercase">Nama</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-neutral-400 uppercase">NIM</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-neutral-400 uppercase">Email</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-neutral-400 uppercase">Prodi</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-neutral-400 uppercase">Booking</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-neutral-400 uppercase">Status</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-neutral-400 uppercase">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-700/30">
                    {users
                      .filter((user) => user.name.toLowerCase().includes(searchQuery.toLowerCase()) || user.email.toLowerCase().includes(searchQuery.toLowerCase()) || user.nim.includes(searchQuery))
                      .map((user) => (
                        <tr key={user.id} className="hover:bg-neutral-700/20 transition-colors">
                          <td className="px-6 py-4">
                            <div>
                              <p className="text-white font-medium">{user.name}</p>
                              <p className="text-neutral-500 text-sm">{user.joinedDate}</p>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-neutral-300 font-mono text-sm">{user.nim}</td>
                          <td className="px-6 py-4 text-neutral-300 text-sm">{user.email}</td>
                          <td className="px-6 py-4 text-neutral-300 text-sm">{user.major}</td>
                          <td className="px-6 py-4">
                            <span className="text-white font-semibold">{user.totalBookings}</span>
                            <span className="text-neutral-500 text-sm ml-1">booking</span>
                          </td>
                          <td className="px-6 py-4">
                            <button
                              onClick={() => updateUserStatus(user.id, user.status === "active" ? "inactive" : "active")}
                              className={`px-3 py-1 rounded-full text-xs font-medium border ${user.status === "active" ? "bg-green-500/10 border-green-500/20 text-green-400" : "bg-gray-500/10 border-gray-500/20 text-gray-400"}`}
                            >
                              {user.status === "active" ? "Aktif" : "Nonaktif"}
                            </button>
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-2">
                              <button className="p-2 text-blue-400 hover:bg-blue-500/10 rounded-lg transition-all">
                                <Eye className="w-4 h-4" />
                              </button>
                              <button className="p-2 text-orange-400 hover:bg-orange-500/10 rounded-lg transition-all">
                                <Edit className="w-4 h-4" />
                              </button>
                              <button className="p-2 text-red-400 hover:bg-red-500/10 rounded-lg transition-all">
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>
        )}

        {/* Bookings Tab */}
        {activeTab === "bookings" && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="bg-neutral-800/50 backdrop-blur-sm rounded-xl border border-neutral-700/50 overflow-hidden">
              {/* Search Bar */}
              <div className="p-6 border-b border-neutral-700/50">
                <div className="flex gap-4">
                  <div className="relative flex-1">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-500" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Cari booking..."
                      className="w-full pl-12 pr-4 py-3 bg-neutral-700/50 border border-neutral-600 rounded-xl text-white placeholder:text-neutral-500 focus:outline-none focus:border-orange-500"
                    />
                  </div>
                  <button className="px-6 py-3 bg-orange-500 text-white rounded-xl hover:bg-orange-600 transition-all font-medium">
                    <Download className="w-5 h-5 inline mr-2" />
                    Export
                  </button>
                </div>
              </div>

              {/* Bookings Table */}
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-neutral-700/30">
                    <tr>
                      <th className="px-6 py-4 text-left text-xs font-medium text-neutral-400 uppercase">ID</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-neutral-400 uppercase">User</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-neutral-400 uppercase">Item</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-neutral-400 uppercase">Kategori</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-neutral-400 uppercase">Tanggal</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-neutral-400 uppercase">Total</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-neutral-400 uppercase">Status</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-neutral-400 uppercase">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-700/30">
                    {bookings
                      .filter((booking) => booking.id.toLowerCase().includes(searchQuery.toLowerCase()) || booking.userName.toLowerCase().includes(searchQuery.toLowerCase()) || booking.item.toLowerCase().includes(searchQuery.toLowerCase()))
                      .map((booking) => (
                        <tr key={booking.id} className="hover:bg-neutral-700/20 transition-colors">
                          <td className="px-6 py-4">
                            <span className="text-white font-mono text-sm">{booking.id}</span>
                          </td>
                          <td className="px-6 py-4">
                            <div>
                              <p className="text-white font-medium">{booking.userName}</p>
                              <p className="text-neutral-500 text-xs">{booking.userEmail}</p>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-neutral-300">{booking.item}</td>
                          <td className="px-6 py-4">
                            <span className="px-3 py-1 bg-neutral-700/50 rounded-full text-xs text-neutral-300">{booking.category}</span>
                          </td>
                          <td className="px-6 py-4">
                            <div className="text-sm">
                              <p className="text-neutral-300">{booking.startDate}</p>
                              <p className="text-neutral-500 text-xs">s/d {booking.endDate}</p>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <span className="text-white font-semibold">{booking.isStudent ? "GRATIS" : `Rp ${booking.total.toLocaleString("id-ID")}`}</span>
                          </td>
                          <td className="px-6 py-4">{getStatusBadge(booking.status)}</td>
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-2">
                              {booking.status === "pending" && (
                                <>
                                  <button onClick={() => updateBookingStatus(booking.id, "approved")} className="p-2 text-green-400 hover:bg-green-500/10 rounded-lg transition-all" title="Setujui">
                                    <CheckCircle className="w-4 h-4" />
                                  </button>
                                  <button onClick={() => updateBookingStatus(booking.id, "cancelled")} className="p-2 text-red-400 hover:bg-red-500/10 rounded-lg transition-all" title="Tolak">
                                    <XCircle className="w-4 h-4" />
                                  </button>
                                </>
                              )}
                              <button className="p-2 text-blue-400 hover:bg-blue-500/10 rounded-lg transition-all">
                                <Eye className="w-4 h-4" />
                              </button>
                              <button onClick={() => deleteBooking(booking.id)} className="p-2 text-red-400 hover:bg-red-500/10 rounded-lg transition-all">
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
