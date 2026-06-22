import { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { ArrowRight, Download, Loader2 } from "lucide-react";
import { Reveal, SectionLabel } from "@/components/Reveal";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;
const SKYLINE = "https://images.unsplash.com/photo-1543852942-5074cb5a8bbf?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Njl8MHwxfHNlYXJjaHwxfHxwZXJ0aCUyMGNpdHklMjBuaWdodCUyMHNreWxpbmV8ZW58MHx8fHwxNzgyMTY3ODg1fDA&ixlib=rb-4.1.0&q=85";

export const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", company: "", message: "" });
  const [loading, setLoading] = useState(false);

  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Please fill in name, email, and message.");
      return;
    }
    setLoading(true);
    try {
      await axios.post(`${API}/contact`, form);
      toast.success("Message sent. I'll be in touch shortly.");
      setForm({ name: "", email: "", company: "", message: "" });
    } catch (err) {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="relative px-6 md:px-12 lg:px-24 py-24 md:py-32 overflow-hidden" data-testid="contact-section">
      <div className="absolute inset-0 -z-10">
        <img src={SKYLINE} alt="" className="w-full h-full object-cover opacity-[0.12]" />
        <div className="absolute inset-0 bg-ink/90" />
        <div
          className="absolute bottom-0 left-1/4 w-[40rem] h-[40rem] rounded-full blur-[150px] opacity-[0.13]"
          style={{ background: "radial-gradient(circle, #ccff00 0%, transparent 65%)" }}
        />
      </div>

      <SectionLabel index="07" testid="label-contact">Contact</SectionLabel>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20">
        <Reveal>
          <h2 className="font-display font-bold uppercase tracking-tighter text-5xl sm:text-6xl lg:text-7xl text-white leading-[0.9]">
            Let's build <br /> something <span className="text-accent">remarkable.</span>
          </h2>
          <p className="font-body text-zinc-400 text-lg leading-relaxed mt-8 max-w-md">
            Open to strategic roles, executive partnerships, advisory, and venture collaboration.
            Perth-based, operating globally.
          </p>
          <a
            href="/cv-jamison-parker.txt"
            download
            data-testid="download-cv-btn"
            className="inline-flex items-center gap-2 mt-8 font-mono text-sm uppercase tracking-widest text-white border border-zinc-700 px-6 py-3 hover:border-accent hover:text-accent transition-colors duration-150"
          >
            <Download size={16} /> Download CV
          </a>
        </Reveal>

        <Reveal delay={0.1}>
          <form onSubmit={submit} data-testid="contact-form" className="flex flex-col gap-7">
            {[
              { k: "name", label: "Name *", type: "text", ph: "Jane Doe" },
              { k: "email", label: "Email *", type: "email", ph: "jane@company.com" },
              { k: "company", label: "Company", type: "text", ph: "Optional" },
            ].map((field) => (
              <div key={field.k} className="flex flex-col gap-2">
                <label className="font-mono text-[11px] tracking-[0.2em] uppercase text-zinc-500">{field.label}</label>
                <input
                  type={field.type}
                  value={form[field.k]}
                  onChange={update(field.k)}
                  placeholder={field.ph}
                  data-testid={`contact-${field.k}-input`}
                  className="bg-transparent border-0 border-b border-zinc-700 py-2.5 text-white font-body placeholder:text-zinc-600 focus:outline-none focus:border-accent transition-colors"
                />
              </div>
            ))}
            <div className="flex flex-col gap-2">
              <label className="font-mono text-[11px] tracking-[0.2em] uppercase text-zinc-500">Message *</label>
              <textarea
                rows={4}
                value={form.message}
                onChange={update("message")}
                placeholder="Tell me about the brief…"
                data-testid="contact-message-input"
                className="bg-transparent border-0 border-b border-zinc-700 py-2.5 text-white font-body placeholder:text-zinc-600 focus:outline-none focus:border-accent transition-colors resize-none"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              data-testid="contact-submit-button"
              className="group inline-flex items-center justify-center gap-2 bg-accent text-black font-mono font-bold uppercase tracking-widest text-sm px-7 py-4 hover:bg-[#b3e600] transition-colors duration-150 disabled:opacity-60 mt-2"
            >
              {loading ? <Loader2 size={16} className="animate-spin" /> : <>Get In Touch <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" /></>}
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
};
