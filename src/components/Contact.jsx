import { useState } from "react";
import { Mail, Phone, MapPin } from "lucide-react";
import { supabase } from "../lib/supabase";

export default function Contact() {
  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    organization: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();

    setLoading(true);
    setSuccess("");
    setError("");

    const { data, error: insertError } = await supabase
      .from("contact_messages")
      .insert([
        {
          full_name: formData.full_name,
          email: formData.email,
          organization: formData.organization,
          message: formData.message,
        },
      ])
      .select()
      .single();

    if (insertError) {
      setError("Mesaj gönderilirken bir hata oluştu.");
      console.error(insertError);
      setLoading(false);
      return;
    }

    const subject = "AUTO-PSG+EventNet Talebiniz Alındı";

    const html = `
      <div style="font-family: Arial, sans-serif; line-height: 1.6;">
        <h2>Talebiniz Alındı</h2>

        <p>Merhaba ${formData.full_name},</p>

        <p>
          AUTO-PSG+EventNet projemizle ilgili bizimle iletişime geçtiğiniz için teşekkür ederiz.
        </p>

        <p>
          Mesajınız tarafımıza ulaşmıştır. Size en kısa sürede dönüş sağlayacağız.
        </p>

        <br />

        <p>İyi günler dileriz.</p>

        <p>
          <strong>AUTO-PSG+EventNet Ekibi</strong>
        </p>
      </div>
    `;

    const { error: mailError } = await supabase.functions.invoke(
      "send-email",
      {
        body: {
          to: formData.email,
          subject,
          html,
        },
      }
    );

    if (!mailError) {
      await supabase.from("email_logs").insert([
        {
          contact_message_id: data.id,
          recipient_email: formData.email,
          subject,
          body: formData.message,
          status: "sent",
        },
      ]);
    }

    setSuccess(
      "Mesajınız başarıyla gönderildi. Bilgilendirme maili de iletildi."
    );

    setFormData({
      full_name: "",
      email: "",
      organization: "",
      message: "",
    });

    setLoading(false);
  }

  return (
    <section id="contact" className="bg-slate-50 px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <h2 className="text-5xl font-extrabold tracking-tight text-slate-950">
            İletişime Geçin
          </h2>

          <p className="mt-5 text-xl text-slate-600">
            Demo talep etmek veya daha fazla bilgi almak için bizimle iletişime geçin
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-5xl gap-8 lg:grid-cols-2">
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm"
          >
            <h3 className="text-xl font-extrabold text-slate-950">
              Mesaj Gönderin
            </h3>

            <p className="mt-2 text-slate-500">
              Formu doldurun, size en kısa sürede dönüş yapalım
            </p>

            <div className="mt-7 space-y-4">
              <input
                name="full_name"
                value={formData.full_name}
                onChange={handleChange}
                className="input-style"
                placeholder="Adınız Soyadınız"
                required
              />

              <input
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="input-style"
                placeholder="E-posta Adresiniz"
                type="email"
                required
              />

              <input
                name="organization"
                value={formData.organization}
                onChange={handleChange}
                className="input-style"
                placeholder="Kurum / Organizasyon"
              />

              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                className="input-style h-28 resize-none"
                placeholder="Mesajınız"
                required
              />

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-xl bg-blue-600 py-4 font-bold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Gönderiliyor..." : "Gönder"}
              </button>

              {success && (
                <p className="rounded-xl bg-green-50 p-3 text-sm font-semibold text-green-700">
                  {success}
                </p>
              )}

              {error && (
                <p className="rounded-xl bg-red-50 p-3 text-sm font-semibold text-red-700">
                  {error}
                </p>
              )}
            </div>
          </form>

          <div className="space-y-6">
            <ContactCard
              icon={Mail}
              title="E-posta"
              text="info@autopsg-eventnet.com"
              className="border-blue-200 bg-blue-50 text-blue-600"
              iconClass="bg-blue-600 text-white"
            />

            <ContactCard
              icon={Phone}
              title="Telefon"
              text="+90 (212) 123 45 67"
              className="border-purple-200 bg-purple-50 text-purple-600"
              iconClass="bg-purple-600 text-white"
            />

            <ContactCard
              icon={MapPin}
              title="Adres"
              text="Teknopark İstanbul Pendik / İstanbul, Türkiye"
              className="border-green-200 bg-green-50 text-green-700"
              iconClass="bg-green-600 text-white"
            />

            <div className="rounded-2xl bg-gradient-to-br from-slate-900 to-blue-900 p-8 text-white shadow-sm">
              <h3 className="text-xl font-extrabold">Çalışma Saatleri</h3>

              <div className="mt-5 space-y-3 text-lg text-blue-100">
                <p>Pazartesi - Cuma: 09:00 - 18:00</p>
                <p>Cumartesi: 10:00 - 14:00</p>
                <p>Pazar: Kapalı</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactCard({ icon: Icon, title, text, className, iconClass }) {
  return (
    <div className={`rounded-2xl border p-7 shadow-sm ${className}`}>
      <div className="flex items-center gap-5">
        <div
          className={`flex h-14 w-14 items-center justify-center rounded-xl ${iconClass}`}
        >
          <Icon size={28} />
        </div>

        <div>
          <h3 className="text-xl font-extrabold text-slate-950">{title}</h3>
          <p className="mt-1 text-lg font-semibold">{text}</p>
        </div>
      </div>
    </div>
  );
}