// src/pages/AdminDashboard.jsx

import { useEffect, useMemo, useState } from "react";
import { Search, Mail, RefreshCcw, Filter } from "lucide-react";
import { supabase } from "../lib/supabase";

const statusLabels = {
  new: "Yeni",
  contacted: "Dönüş Yapıldı",
  closed: "Kapatıldı",
};

export default function AdminDashboard() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const [selectedMessage, setSelectedMessage] = useState(null);
  const [mailSubject, setMailSubject] = useState("");
  const [mailBody, setMailBody] = useState("");
  const [sendingMail, setSendingMail] = useState(false);

  async function getMessages() {
    setLoading(true);

    const { data, error } = await supabase
      .from("contact_messages")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error(error);
      setLoading(false);
      return;
    }

    setMessages(data);
    setLoading(false);
  }

  async function updateStatus(id, status) {
    const { error } = await supabase
      .from("contact_messages")
      .update({ status })
      .eq("id", id);

    if (error) {
      console.error(error);
      alert("Durum güncellenemedi.");
      return;
    }

    setMessages((prev) =>
      prev.map((message) =>
        message.id === id ? { ...message, status } : message
      )
    );
  }

  function openMailModal(message) {
    setSelectedMessage(message);

    setMailSubject("AUTO-PSG+EventNet Bilgilendirme");

    setMailBody(`Merhaba ${message.full_name},

AUTO-PSG+EventNet projemizle ilgili bizimle iletişime geçtiğiniz için teşekkür ederiz.

Talebiniz tarafımıza ulaşmıştır. Size en kısa sürede dönüş sağlayacağız.

İyi günler dileriz.`);
  }

  function closeMailModal() {
    setSelectedMessage(null);
    setMailSubject("");
    setMailBody("");
  }

  async function sendMail() {
    if (!selectedMessage) return;

    setSendingMail(true);

    const html = `
      <div style="font-family: Arial, sans-serif; line-height: 1.6;">
        ${mailBody
          .split("\n")
          .map((line) => `<p>${line}</p>`)
          .join("")}
      </div>
    `;

    const { error: functionError } = await supabase.functions.invoke(
      "send-email",
      {
        body: {
          to: selectedMessage.email,
          subject: mailSubject,
          html,
        },
      }
    );

    if (functionError) {
      console.error(functionError);
      alert("Mail gönderilemedi.");
      setSendingMail(false);
      return;
    }

    await supabase.from("email_logs").insert([
      {
        contact_message_id: selectedMessage.id,
        recipient_email: selectedMessage.email,
        subject: mailSubject,
        body: mailBody,
        status: "sent",
      },
    ]);

    await updateStatus(selectedMessage.id, "contacted");

    setSendingMail(false);
    closeMailModal();

    alert("Mail başarıyla gönderildi.");
  }

  useEffect(() => {
    getMessages();
  }, []);

  const filteredMessages = useMemo(() => {
    return messages.filter((message) => {
      const matchesSearch =
        message.full_name
          ?.toLowerCase()
          .includes(search.toLowerCase()) ||
        message.email?.toLowerCase().includes(search.toLowerCase()) ||
        message.organization
          ?.toLowerCase()
          .includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "all"
          ? true
          : message.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [messages, search, statusFilter]);

  const last7DaysMessages = messages.filter((message) => {
    const createdAt = new Date(message.created_at);
    const now = new Date();

    const diff =
      (now.getTime() - createdAt.getTime()) /
      (1000 * 60 * 60 * 24);

    return diff <= 7;
  });

  return (
    <main className="min-h-screen bg-slate-100 p-4 md:p-6">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
          <div>
            <h1 className="text-4xl font-extrabold text-slate-950">
              Admin Dashboard
            </h1>

            <p className="mt-2 text-slate-500">
              AUTO-PSG+EventNet yönetim paneli
            </p>
          </div>

          <a
            href="/"
            className="rounded-2xl bg-slate-950 px-5 py-3 text-center font-bold text-white transition hover:bg-blue-600"
          >
            Siteye Dön
          </a>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-4">
          <DashboardCard
            title="Toplam Mesaj"
            value={messages.length}
          />

          <DashboardCard
            title="Yeni Mesaj"
            value={
              messages.filter((m) => m.status === "new").length
            }
            color="blue"
          />

          <DashboardCard
            title="Son 7 Gün"
            value={last7DaysMessages.length}
            color="purple"
          />

          <DashboardCard
            title="Dönüş Yapıldı"
            value={
              messages.filter((m) => m.status === "contacted")
                .length
            }
            color="green"
          />
        </div>

        <section className="mt-10 rounded-3xl bg-white p-6 shadow-sm">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-2xl font-extrabold text-slate-950">
                Gelen Mesajlar
              </h2>

              <p className="mt-1 text-slate-500">
                Kullanıcı taleplerini yönetin
              </p>
            </div>

            <div className="flex flex-col gap-3 md:flex-row">
              <div className="relative">
                <Search
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Ara..."
                  className="rounded-2xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="relative">
                <Filter
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <select
                  value={statusFilter}
                  onChange={(e) =>
                    setStatusFilter(e.target.value)
                  }
                  className="rounded-2xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-10 outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">Tüm Durumlar</option>
                  <option value="new">Yeni</option>
                  <option value="contacted">
                    Dönüş Yapıldı
                  </option>
                  <option value="closed">Kapatıldı</option>
                </select>
              </div>

              <button
                onClick={getMessages}
                className="flex items-center justify-center gap-2 rounded-2xl border border-slate-200 px-5 py-3 font-bold text-slate-700 transition hover:bg-slate-50"
              >
                <RefreshCcw size={18} />
                Yenile
              </button>
            </div>
          </div>

          {loading ? (
            <p className="mt-8 text-slate-500">
              Yükleniyor...
            </p>
          ) : filteredMessages.length === 0 ? (
            <p className="mt-8 text-slate-500">
              Sonuç bulunamadı.
            </p>
          ) : (
            <div className="mt-8 overflow-x-auto">
              <table className="w-full min-w-[1100px] text-left">
                <thead>
                  <tr className="border-b text-sm text-slate-500">
                    <th className="py-3">Kullanıcı</th>
                    <th className="py-3">Kurum</th>
                    <th className="py-3">Mesaj</th>
                    <th className="py-3">Durum</th>
                    <th className="py-3">Tarih</th>
                    <th className="py-3">İşlem</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredMessages.map((message) => (
                    <tr
                      key={message.id}
                      className="border-b align-top"
                    >
                      <td className="py-5">
                        <div>
                          <p className="font-bold text-slate-950">
                            {message.full_name}
                          </p>

                          <a
                            href={`mailto:${message.email}`}
                            className="mt-1 block text-sm text-blue-600"
                          >
                            {message.email}
                          </a>

                          {message.status === "new" && (
                            <span className="mt-2 inline-flex rounded-full bg-blue-100 px-3 py-1 text-xs font-bold text-blue-700">
                              Yeni
                            </span>
                          )}
                        </div>
                      </td>

                      <td className="py-5 text-slate-600">
                        {message.organization || "-"}
                      </td>

                      <td className="max-w-xs py-5 text-slate-600">
                        {message.message}
                      </td>

                      <td className="py-5">
                        <select
                          value={message.status}
                          onChange={(e) =>
                            updateStatus(
                              message.id,
                              e.target.value
                            )
                          }
                          className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-bold text-slate-700 outline-none focus:ring-2 focus:ring-blue-500"
                        >
                          <option value="new">Yeni</option>
                          <option value="contacted">
                            Dönüş Yapıldı
                          </option>
                          <option value="closed">
                            Kapatıldı
                          </option>
                        </select>

                        <p className="mt-2 text-xs font-semibold text-slate-400">
                          {statusLabels[message.status]}
                        </p>
                      </td>

                      <td className="py-5 text-slate-500">
                        {new Date(
                          message.created_at
                        ).toLocaleDateString("tr-TR")}
                      </td>

                      <td className="py-5">
                        <button
                          onClick={() =>
                            openMailModal(message)
                          }
                          className="flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-sm font-bold text-white transition hover:bg-blue-700"
                        >
                          <Mail size={16} />
                          Mail Gönder
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>

      {selectedMessage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 px-4">
          <div className="w-full max-w-2xl rounded-3xl bg-white p-7 shadow-xl">
            <h2 className="text-2xl font-extrabold text-slate-950">
              Mail Gönder
            </h2>

            <p className="mt-2 text-slate-500">
              Alıcı:
              <span className="ml-2 font-semibold text-blue-600">
                {selectedMessage.email}
              </span>
            </p>

            <div className="mt-6 space-y-4">
              <input
                value={mailSubject}
                onChange={(e) =>
                  setMailSubject(e.target.value)
                }
                className="input-style"
                placeholder="Mail konusu"
              />

              <textarea
                value={mailBody}
                onChange={(e) =>
                  setMailBody(e.target.value)
                }
                className="input-style h-56 resize-none"
                placeholder="Mail içeriği"
              />

              <div className="flex flex-col gap-3 sm:flex-row">
                <button
                  onClick={sendMail}
                  disabled={sendingMail}
                  className="flex-1 rounded-xl bg-blue-600 py-4 font-bold text-white transition hover:bg-blue-700 disabled:opacity-60"
                >
                  {sendingMail
                    ? "Gönderiliyor..."
                    : "Maili Gönder"}
                </button>

                <button
                  onClick={closeMailModal}
                  className="flex-1 rounded-xl border border-slate-200 py-4 font-bold text-slate-700 transition hover:bg-slate-50"
                >
                  İptal
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

function DashboardCard({ title, value, color = "slate" }) {
  const colorMap = {
    slate: "from-slate-900 to-slate-700",
    blue: "from-blue-600 to-blue-500",
    purple: "from-purple-600 to-purple-500",
    green: "from-green-600 to-green-500",
  };

  return (
    <div
      className={`rounded-3xl bg-gradient-to-br ${colorMap[color]} p-6 text-white shadow-sm`}
    >
      <p className="text-sm font-medium text-white/80">
        {title}
      </p>

      <h2 className="mt-3 text-5xl font-extrabold">
        {value}
      </h2>
    </div>
  );
}