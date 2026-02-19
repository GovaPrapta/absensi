"use client";

import { useEffect, useState } from "react";
import Swal from "sweetalert2";

export default function Home() {
  const [data, setData] = useState<any[]>([]);
  const [ket, setKet] = useState("");
  const [showHonor, setShowHonor] = useState(false);
  const [loading, setLoading] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const fetchData = async () => {
    const res = await fetch("/api/absen");
    const result = await res.json();
    setData(result);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleAbsen = async () => {
    if (!ket) {
      Swal.fire({
        icon: "warning",
        title: "Oops...",
        text: "Silakan isi keterangan terlebih dahulu!",
        confirmButtonColor: "#64748b",
      });
      return;
    }

    setLoading(true);

    try {
      await fetch("/api/absen", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          tanggal: new Date().toISOString().split("T")[0],
          keterangan: ket,
        }),
      });

      setKet("");
      await fetchData();

      Swal.fire({
        icon: "success",
        title: "Berhasil!",
        text: "Absensi berhasil dicatat 🎉",
        timer: 1800,
        showConfirmButton: false,
      });
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Terjadi Kesalahan",
        text: "Gagal menyimpan data.",
        confirmButtonColor: "#dc2626",
      });
    }

    setLoading(false);
  };

  const totalHari = data.length;
  const totalHonor = totalHari * 120000;

  const theme = darkMode ? "bg-slate-900 text-slate-100" : "bg-slate-100 text-slate-800";

  const cardTheme = darkMode ? "bg-slate-800 border border-slate-700" : "bg-white";

  return (
    <div className={`min-h-screen transition-all duration-500 ${theme}`}>
      <div className="max-w-3xl mx-auto p-6 space-y-6">
        {/* HEADER */}
        <div className={`shadow-lg rounded-2xl p-6 ${cardTheme}`}>
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-semibold">🏢 Absen GGOva</h1>
              <p className="text-sm opacity-70">Sistem absensi & perhitungan honor</p>
            </div>

            {/* TOGGLE THEME */}
            <button onClick={() => setDarkMode(!darkMode)} className="px-4 py-2 text-sm rounded-full bg-slate-200 dark:bg-slate-700 hover:opacity-80 transition">
              {darkMode ? "☀ Light" : "🌙 Dark"}
            </button>
          </div>
        </div>

        {/* INPUT CARD */}
        <div className={`shadow-md rounded-2xl p-6 space-y-4 ${cardTheme}`}>
          <input
            className={`w-full p-3 rounded-lg border outline-none transition 
            ${darkMode ? "bg-slate-700 border-slate-600 focus:ring-2 focus:ring-slate-500" : "border-slate-300 focus:ring-2 focus:ring-slate-300"}`}
            placeholder="Tulis keterangan..."
            value={ket}
            onChange={(e) => setKet(e.target.value)}
          />

          <div className="grid grid-cols-4 gap-2 text-sm">
            <button onClick={() => setKet("Masuk Kantor")} className="bg-slate-400/60 hover:bg-slate-400/80 py-2 rounded-lg transition">
              Masuk
            </button>
            <button onClick={() => setKet("WFH")} className="bg-slate-400/60 hover:bg-slate-400/80 py-2 rounded-lg transition">
              WFH
            </button>
            <button onClick={() => setKet("Izin")} className="bg-slate-400/60 hover:bg-slate-400/80 py-2 rounded-lg transition">
              Izin
            </button>
            <button onClick={() => setKet("Sakit")} className="bg-slate-400/60 hover:bg-slate-400/80 py-2 rounded-lg transition">
              Sakit
            </button>
          </div>

          <button onClick={handleAbsen} disabled={loading} className="w-full py-3 rounded-xl font-medium bg-slate-600 hover:bg-slate-700 text-white transition">
            {loading ? "Menyimpan..." : "📍 Absen Hari Ini"}
          </button>
        </div>

        {/* STATISTIK */}
        <div className="grid grid-cols-2 gap-4">
          <div className={`rounded-2xl p-6 text-center shadow-md ${cardTheme}`}>
            <p className="text-sm opacity-70">Total Hari</p>
            <p className="text-2xl font-semibold mt-1">{totalHari}</p>
          </div>

          <div className={`rounded-2xl p-6 text-center shadow-md ${cardTheme}`}>
            <p className="text-sm opacity-70">Total Honor</p>

            {showHonor ? (
              <div>
                <p className="text-2xl font-semibold mt-1">Rp {totalHonor.toLocaleString()}</p>
                <button onClick={() => setShowHonor(false)} className="text-xs opacity-70 mt-1">
                  Sembunyikan
                </button>
              </div>
            ) : (
              <button onClick={() => setShowHonor(true)} className="mt-2 text-sm underline opacity-80">
                💰 Hitung
              </button>
            )}
          </div>
        </div>

        {/* RIWAYAT */}
        <div className={`rounded-2xl p-6 shadow-md ${cardTheme}`}>
          <h2 className="font-medium mb-4 opacity-80">📋 Riwayat Absen</h2>

          <div className="space-y-2 max-h-64 overflow-y-auto">
            {data.length === 0 && <p className="text-sm opacity-50">Belum ada data.</p>}

            {data
              .slice()
              .reverse()
              .map((row, i) => (
                <div
                  key={i}
                  className={`flex justify-between p-3 rounded-lg text-sm transition
                    ${darkMode ? "hover:bg-slate-700" : "hover:bg-slate-50"}
                  `}
                >
                  <span>{row[0]}</span>
                  <span className="font-medium">{row[1]}</span>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}
