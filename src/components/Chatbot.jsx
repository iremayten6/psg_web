import { useState } from "react";
import { Bot, Send, X, MessageCircle } from "lucide-react";

const answers = [
  {
    keywords: ["auto", "psg", "evre", "uyku"],
    answer:
      "AUTO-PSG modülü, PSG sinyallerinden otomatik uyku evreleme yapmayı hedefler. Wake, N1, N2, N3 ve REM gibi evreleri analiz eder.",
  },
  {
    keywords: ["eventnet", "apne", "hipopne", "solunum"],
    answer:
      "EventNet modülü, apne ve hipopne gibi solunum olaylarını event-level seviyede tespit etmek için tasarlanmıştır.",
  },
  {
    keywords: ["demo", "talep", "iletişim"],
    answer:
      "Demo talep etmek için sayfanın altındaki iletişim formunu doldurabilirsiniz. Talebiniz admin paneline düşer ve size otomatik bilgilendirme maili gider.",
  },
  {
    keywords: ["admin", "panel"],
    answer:
      "Admin panelde gelen mesajlar görüntülenebilir, durumları güncellenebilir ve kullanıcılara e-posta gönderilebilir.",
  },
  {
    keywords: ["klinik", "doktor", "karar"],
    answer:
      "Bu sistem klinik karar destek amacıyla tasarlanmıştır. Nihai tıbbi karar her zaman uzman hekim değerlendirmesiyle verilmelidir.",
  },
];

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "Merhaba! AUTO-PSG+EventNet hakkında sorularını yanıtlayabilirim.",
    },
  ]);
  const [input, setInput] = useState("");

  function getBotAnswer(text) {
    const lowerText = text.toLowerCase();

    const matched = answers.find((item) =>
      item.keywords.some((keyword) => lowerText.includes(keyword))
    );

    return (
      matched?.answer ||
      "Bu konuda net bir yanıt bulamadım. Demo, AUTO-PSG, EventNet, admin panel veya klinik kullanım hakkında soru sorabilirsiniz."
    );
  }

  function handleSend(e) {
    e.preventDefault();

    if (!input.trim()) return;

    const userMessage = {
      sender: "user",
      text: input,
    };

    const botMessage = {
      sender: "bot",
      text: getBotAnswer(input),
    };

    setMessages((prev) => [...prev, userMessage, botMessage]);
    setInput("");
  }

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {open && (
        <div className="mb-4 w-[340px] overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl">
          <div className="flex items-center justify-between bg-blue-600 px-5 py-4 text-white">
            <div className="flex items-center gap-3">
              <Bot size={24} />
              <div>
                <h3 className="font-bold">AUTO-PSG Asistan</h3>
                <p className="text-xs text-blue-100">Proje bilgilendirme botu</p>
              </div>
            </div>

            <button onClick={() => setOpen(false)}>
              <X size={20} />
            </button>
          </div>

          <div className="h-80 space-y-3 overflow-y-auto bg-slate-50 p-4">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                  message.sender === "user"
                    ? "ml-auto bg-blue-600 text-white"
                    : "bg-white text-slate-700 shadow-sm"
                }`}
              >
                {message.text}
              </div>
            ))}
          </div>

          <form onSubmit={handleSend} className="flex gap-2 bg-white p-4">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Soru yaz..."
              className="flex-1 rounded-xl bg-slate-100 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-blue-500"
            />

            <button className="rounded-xl bg-blue-600 px-4 text-white hover:bg-blue-700">
              <Send size={18} />
            </button>
          </form>
        </div>
      )}

      <button
        onClick={() => setOpen((prev) => !prev)}
        className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-600 text-white shadow-xl shadow-blue-500/40 hover:bg-blue-700"
      >
        <MessageCircle size={30} />
      </button>
    </div>
  );
}