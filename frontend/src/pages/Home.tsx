import { useState } from "react";
import GoogleButton from "../components/GoogleButton";
import Navbar from "../components/Navbar";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router";
import { MoveRight, MoveUpRight } from "lucide-react";
const FEATURES = [
  {
    tag: "YOUR CHOICE OF UPLOAD",
    title: "Client-side encryption or normal upload.",
    description:
      "Choose client-side encryption for local browser protection before upload, or go with standard normal upload when you want quick transfers.",
    metric: "Flexible Upload Mode",
  },
  {
    tag: "FREE TIER",
    title: "Upload up to 20 files at no cost.",
    description:
      "Store and download up to 20 files free on DropNest with a clean, straightforward interface.",
    metric: "Up to 20 Files Free",
  },
  {
    tag: "ANYTIME ACCESS",
    title: "Easy to use, available 24/7.",
    description:
      "Upload and download your files whenever you need them day or night with zero complicated steps.",
    metric: "24/7 Availability",
  },
];

const FAQS = [
  {
    q: "How do I sign in to get started?",
    a: "Click the Google sign-in button in the header or hero section to get started right away.",
  },
  {
    q: "Can I choose between encrypted upload and normal upload on DropNest?",
    a: "Yes. You can choose whether you want client-side encryption (encrypted on your device before upload) or a normal upload.",
  },
  {
    q: "How does client-side encryption work?",
    a: "When you choose client-side encryption, your file is encrypted locally in your browser before being uploaded.",
  },
  {
    q: "How many files can I upload for free?",
    a: "You can upload up to 20 files for free on DropNest.",
  },
  {
    q: "Can I download my files 24/7?",
    a: "Yes. DropNest is designed for 24/7 availability so you can upload and download files anytime.",
  },
];

export default function Home() {
  const { user } = useAuth();
  const [uploadMode, setUploadMode] = useState("encrypted");
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  const isEncrypted = uploadMode === "encrypted";

  return (
    <div
      style={{ fontFamily: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif" }}
      className="min-h-screen overflow-x-hidden bg-[#fbfbfd] text-[#1d1d1f] antialiased selection:bg-[#0071e3]/15 selection:text-[#0071e3]"
    >
      <Navbar />
      <main>

        <section className="relative overflow-hidden pt-12 pb-16 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-28">
          <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[420px] bg-[radial-gradient(ellipse_at_top,rgba(0,113,227,0.10),transparent_70%)]" />

          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
            <div className="inline-flex  items-center justify-center gap-2 rounded-full border border-black/[0.07] bg-white px-3.5 py-1.5 
            text-[8px] font-semibold text-[#424245] shadow-2xs sm:text-[12px]">

              <span className="h-2 w-2 rounded-full bg-[#0071e3]" />
              <span>Up to 20 Free Files</span>
              <span className="text-[#c7c7cc]">•</span>
              <span>Encrypted or Normal Upload</span>
              <span className="text-[#c7c7cc]">•</span>
              <span>24/7 Access</span>
            </div>

            <h1 className="mt-6 text-[34px] leading-[1.1] font-bold tracking-[-0.035em] text-[#1d1d1f] sm:text-5xl lg:text-[62px]">
              Upload your way.
              <br />
              <span className="bg-gradient-to-r from-[#1d1d1f] via-[#1d1d1f] to-[#0071e3] bg-clip-text text-transparent">
                Simple, fast, always on.
              </span>
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-[15px] leading-relaxed font-normal text-[#6e6e73] sm:text-[18px]">
              Welcome to <strong className="font-semibold text-[#1d1d1f]">DropNest</strong>.
              Upload up to 20 files for free, choose client-side encryption or
              normal upload, and download your files easily 24/7.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3">

              {user ? <Link
                to="/dashboard"
                className="group inline-flex items-center justify-center gap-1.5 rounded-full bg-[#0071e3] px-6 py-2.5 text-[15px] font-medium tracking-tight text-white shadow-sm transition-all duration-200 hover:bg-[#0077ed] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071e3]/50 focus-visible:ring-offset-2"
              >
                <span>Dashboard</span>
                <MoveRight
                  size={15}
                  strokeWidth={2.2}
                  className="transition-transform duration-200 
                  group-hover:translate-x-0.5 "
                />
              </Link> : <GoogleButton size="large" />}

              <p className="text-[12px] font-medium text-[#86868b]">
                Free up to 20 files • Easy upload & download • 24/7 availability
              </p>
            </div>

            <div
              id="upload-mode"
              className="mx-auto mt-12 max-w-3xl rounded-[24px] border border-black/[0.07] bg-white p-5 text-left shadow-[0_24px_70px_-24px_rgba(0,0,0,0.09)] sm:rounded-[28px] sm:p-8"
            >
              <div className="flex flex-col justify-between gap-4 border-b border-black/[0.06] pb-5 sm:flex-row sm:items-center">
                <div>
                  <span className="text-[11px] font-bold tracking-[0.07em] text-[#0071e3] uppercase">
                    Choose Upload Mode
                  </span>
                  <h2 className="mt-1 text-lg font-bold tracking-[-0.02em] text-[#1d1d1f] sm:text-xl">
                    {isEncrypted
                      ? "Client-Side Encrypted Upload"
                      : "Normal Upload"}
                  </h2>
                </div>

                <div
                  role="group"
                  aria-label="Choose upload mode"
                  className="grid w-full grid-cols-2 rounded-xl bg-[#f2f2f7] p-1 sm:w-auto"
                >
                  <button
                    type="button"
                    onClick={() => setUploadMode("encrypted")}
                    className={`cursor-pointer rounded-[10px] px-3.5 py-2 text-[12px] font-semibold transition-all sm:text-[13px] ${isEncrypted
                      ? "bg-white text-[#1d1d1f] shadow-xs"
                      : "text-[#6e6e73] hover:text-[#1d1d1f]"
                      }`}
                  >
                    Encrypted
                  </button>
                  <button
                    type="button"
                    onClick={() => setUploadMode("normal")}
                    className={`cursor-pointer rounded-[10px] px-3.5 py-2 text-[12px] font-semibold transition-all sm:text-[13px] ${!isEncrypted
                      ? "bg-white text-[#1d1d1f] shadow-xs"
                      : "text-[#6e6e73] hover:text-[#1d1d1f]"
                      }`}
                  >
                    Normal Upload
                  </button>
                </div>
              </div>

              <p className="mt-4 text-[14px] leading-relaxed text-[#6e6e73] sm:text-[15px]">
                {isEncrypted ? (
                  <>
                    Your file is <strong className="font-semibold text-[#1d1d1f]">encrypted locally on the client side</strong> before upload so you control encryption right in your browser.
                  </>
                ) : (
                  <>
                    You selected <strong className="font-semibold text-[#1d1d1f]">Normal Upload</strong> for standard, straightforward file uploading and instant 24/7 downloading.
                  </>
                )}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-3 sm:gap-4">
                <div className="rounded-2xl bg-[#f5f5f7] p-4">
                  <div className="text-[11px] font-semibold tracking-wide text-[#6e6e73] uppercase">
                    Free Limit
                  </div>
                  <div className="mt-1 text-xl font-bold tracking-[-0.02em] text-[#1d1d1f] sm:text-2xl">
                    Up to 20 Files
                  </div>
                  <div className="mt-1 text-[12px] text-[#6e6e73]">
                    Included free on DropNest
                  </div>
                </div>

                <div className="rounded-2xl bg-[#f5f5f7] p-4">
                  <div className="text-[11px] font-semibold tracking-wide text-[#6e6e73] uppercase">
                    Selected Mode
                  </div>
                  <div className="mt-1 text-xl font-bold tracking-[-0.02em] text-[#1d1d1f] sm:text-2xl">
                    {isEncrypted ? "Client Encrypted" : "Normal Upload"}
                  </div>
                  <div className="mt-1 text-[12px] text-[#6e6e73]">
                    {isEncrypted
                      ? "Encrypted on client side"
                      : "Standard upload flow"}
                  </div>
                </div>

                <div className="rounded-2xl bg-[#f5f5f7] p-4">
                  <div className="text-[11px] font-semibold tracking-wide text-[#6e6e73] uppercase">
                    Availability
                  </div>
                  <div className="mt-1 text-xl font-bold tracking-[-0.02em] text-[#1d1d1f] sm:text-2xl">
                    24/7
                  </div>
                  <div className="mt-1 text-[12px] text-[#6e6e73]">
                    Easy upload & download anytime
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-[11px] font-bold tracking-[0.07em] text-[#0071e3] uppercase sm:text-[12px]">
              Why DropNest
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-[-0.03em] text-[#1d1d1f] sm:text-4xl lg:text-5xl">
              Built for simplicity and control.
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-6">
            {FEATURES.map((item) => (
              <article
                key={item.title}
                className="flex flex-col justify-between rounded-[24px] border border-black/[0.06] bg-white p-6 shadow-[0_10px_30px_-15px_rgba(0,0,0,0.06)] transition-transform duration-200 hover:-translate-y-0.5 sm:p-7"
              >
                <div>
                  <span className="inline-block rounded-full bg-[#f5f5f7] px-3 py-1 text-[11px] font-semibold tracking-wide text-[#424245]">
                    {item.tag}
                  </span>
                  <h3 className="mt-4 text-lg font-bold tracking-[-0.02em] text-[#1d1d1f] sm:text-xl">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-relaxed text-[#6e6e73] sm:text-[15px]">
                    {item.description}
                  </p>
                </div>

                <div className="mt-7 border-t border-black/[0.05] pt-4 text-[13px] font-semibold text-[#1d1d1f]">
                  {item.metric}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="faq" className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="text-center">
            <p className="text-[11px] font-bold tracking-[0.07em] text-[#0071e3] uppercase sm:text-[12px]">
              FAQ
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-[-0.03em] text-[#1d1d1f] sm:text-4xl">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="mt-8 divide-y divide-black/[0.08] rounded-[22px] border border-black/[0.07] bg-white px-4 shadow-[0_12px_36px_-18px_rgba(0,0,0,0.07)] sm:mt-10 sm:rounded-[24px] sm:px-8">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={faq.q} className="py-4 sm:py-5">
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full cursor-pointer items-center justify-between gap-3 text-left"
                  >
                    <span className="text-[15px] font-semibold tracking-[-0.015em] text-[#1d1d1f] sm:text-[17px]">
                      {faq.q}
                    </span>
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#f5f5f7] text-base font-semibold text-[#1d1d1f] transition-transform duration-200`}
                    >
                      {isOpen ? '-' : '+'}
                    </span>
                  </button>

                  {isOpen && (
                    <p className="mt-3 pr-8 text-[14px] leading-relaxed text-[#6e6e73] sm:pr-10 sm:text-[15px]">
                      {faq.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </main>


    </div>
  );
}