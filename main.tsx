import React, { useState as state } from "react";
import { createRoot } from "react-dom/client";
import {
  Layers,
  Search,
  Moon,
  Sun,
  QrCode,
  ImageDown,
  Files,
  FileImage,
  KeyRound,
  Calculator,
  LetterText,
  Mic,
  FileUser,
  MonitorPlay,
  Eraser,
  Code,
  ArrowUpRight,
  X,
  Star,
  LayoutGrid,
  Image,
  Type,
  Wrench,
  Braces,
  Link,
  Palette,
  Shield,
  Receipt,
  Tag,
  CalendarDays,
  Fuel,
} from "lucide-react";
import { DailyCalculator, type CalculatorKind } from "./DailyCalculator";
import { PrivacyCleaner } from "./PrivacyCleaner";
import Markdown from "react-markdown";
import "./style.css";
const labels = [
  "All tools|सभी",
  "Images|चित्र",
  "PDF|PDF",
  "Text|लेखन",
  "Utilities|अन्य",
  "Favorites|पसंदीदा",
];
const icons = [LayoutGrid, Image, Files, Type, Wrench, Star];
const tools = [
  [
    QrCode,
    4,
    "QR Code Generator|QR कोड बनाएं",
    "Turn links or text into a QR code|लिंक या टेक्स्ट का QR कोड",
  ],
  [
    ImageDown,
    1,
    "Image Compressor|चित्र छोटा करें",
    "Reduce photo size as JPEG|JPEG फ़ाइल का आकार घटाएं",
  ],
  [
    Files,
    2,
    "PDF Merger|PDF जोड़ें",
    "Combine multiple PDFs into one|कई PDF एक साथ जोड़ें",
  ],
  [
    KeyRound,
    4,
    "Password Generator|पासवर्ड बनाएं",
    "Create a random, secure password|मज़बूत पासवर्ड बनाएं",
  ],
  [
    FileImage,
    2,
    "Image to PDF|चित्र से PDF",
    "Save photos as a single PDF|फ़ोटो की एक PDF बनाएं",
  ],
  [
    Calculator,
    4,
    "EMI Calculator|किस्त कैलकुलेटर",
    "Estimate monthly loan payments|मासिक किस्त का अनुमान",
  ],
  [
    LetterText,
    3,
    "Word Counter|शब्द गिनें",
    "Count words and characters|शब्द और अक्षर गिनें",
  ],
  [
    Mic,
    3,
    "Text to Speech|लिखा हुआ सुनें",
    "Read text aloud in your browser|ब्राउज़र में आवाज़ सुनें",
  ],
  [
    Code,
    3,
    "Markdown Editor|मार्कडाउन एडिटर",
    "Preview formatted notes|नोट्स का प्रीव्यू देखें",
  ],
  [
    FileUser,
    3,
    "Resume Builder|रिज़्यूमे बनाएं",
    "Format and print your resume|रिज़्यूमे बनाएं और प्रिंट करें",
  ],
  [
    MonitorPlay,
    1,
    "Thumbnail Designer|थंबनेल बनाएं",
    "Add a headline to a 16:9 image|चित्र पर शीर्षक लिखें",
  ],
  [
    Eraser,
    1,
    "Background Remover|बैकग्राउंड हटाएं",
    "Remove a solid background color|एक रंग का बैकग्राउंड हटाएं",
  ],
  [
    Braces,
    3,
    "JSON Formatter|JSON फ़ॉर्मैटर",
    "Format and validate JSON|JSON सजाएं और जांचें",
  ],
  [
    Link,
    4,
    "URL Encoder|URL एन्कोडर",
    "Encode or decode URL components|URL के हिस्से एन्कोड या डीकोड करें",
  ],
  [
    Palette,
    1,
    "Color Converter|रंग कन्वर्टर",
    "Convert HEX colors to RGB|HEX रंग को RGB में बदलें",
  ],
  [
    Shield,
    1,
    "Screenshot Privacy Cleaner|स्क्रीनशॉट से निजी जानकारी छुपाएं",
    "Cover sensitive details before sharing|शेयर करने से पहले निजी जानकारी ढकें",
  ],
  [
    Receipt,
    4,
    "Bill Splitter|बिल बांटें",
    "Split a bill down to the last paisa|बिल का सटीक बंटवारा करें",
  ],
  [
    Tag,
    4,
    "Discount Calculator|छूट कैलकुलेटर",
    "Check the sale price and savings|छूट के बाद की कीमत और बचत देखें",
  ],
  [
    CalendarDays,
    4,
    "Date Calculator|तारीख कैलकुलेटर",
    "Count the days between two dates|दो तारीखों के बीच दिन गिनें",
  ],
  [
    Fuel,
    4,
    "Fuel Cost Calculator|ईंधन खर्च कैलकुलेटर",
    "Estimate fuel needed and trip cost|यात्रा का ईंधन और खर्च निकालें",
  ],
] as const;
const dailyCalculators: Partial<Record<number, CalculatorKind>> = {
  16: "bill",
  17: "discount",
  18: "dates",
  19: "fuel",
};
function App() {
  const [hi, H] = state(localStorage.lang === "hi"),
    [dark, D] = state(localStorage.theme === "dark"),
    [q, Q] = state(""),
    [cat, C] = state(0),
    [id, I] = state(-1),
    [stars, S] = state<number[]>(JSON.parse(localStorage.stars || "[]"));
  const t = (s: string) => s.split("|")[+hi] || s.split("|")[0];
  const list = tools
    .map((_, i) => i)
    .filter(
      (i) =>
        (!cat || (cat === 5 ? stars.includes(i) : tools[i][1] === cat)) &&
        tools[i].join(" ").toLowerCase().includes(q.trim().toLowerCase()),
    );
  return (
    <div className={dark ? "dark" : ""}>
      <header>
        <nav>
          <b>
            <Layers />
            ToolNest
          </b>
          <button
            onClick={() => {
              localStorage.lang = hi ? "en" : "hi";
              H(!hi);
            }}
          >
            {hi ? "English" : "हिन्दी"}
          </button>
          <button
            aria-label="Theme"
            onClick={() => {
              localStorage.theme = dark ? "light" : "dark";
              D(!dark);
            }}
          >
            {dark ? <Sun /> : <Moon />}
          </button>
        </nav>
      </header>
      <main>
        <section>
          <small>✦ {t("FREE & OPEN SOURCE|मुफ़्त और ओपन सोर्स")}</small>
          <h1>
            {t("Everyday tools,|रोज़ के काम,")} <em>{t("one nest.|एक जगह।")}</em>
          </h1>
          <p>
            {t(
              `${tools.length} handy tools that run in your browser. No sign-up required.|${tools.length} आसान टूल सीधे ब्राउज़र में। बिना लॉगिन के।`,
            )}
          </p>
          <label>
            <Search />
            <input
              type="search"
              value={q}
              placeholder={t("Search tools...|टूल खोजें...")}
              onChange={(e) => Q(e.target.value)}
            />
          </label>
          <aside aria-hidden>
            <i>
              <QrCode />
            </i>
            <i>
              <Image />
            </i>
            <i>
              <Code />
            </i>
            <Layers />
          </aside>
        </section>
        <footer>
          {labels.map((s, i) => {
            const Icon = icons[i];
            return (
              <button
                key={s}
                className={cat === i ? "active" : ""}
                onClick={() => C(i)}
              >
                <Icon />
                {t(s)}
              </button>
            );
          })}
        </footer>
        <div className="grid">
          {list.map((i) => {
            const [Icon, , name, desc] = tools[i],
              on = stars.includes(i);
            return (
              <article key={i}>
                <button className="card" onClick={() => I(i)}>
                  <i className={"c" + (i % 6)}>
                    <Icon />
                  </i>
                  <strong>
                    {t(name)} <ArrowUpRight />
                  </strong>
                  <span>{t(desc)}</span>
                </button>
                <button
                  className="star"
                  aria-label={"Favorite " + t(name)}
                  aria-pressed={on}
                  onClick={() => {
                    const a = on ? stars.filter((n) => n !== i) : [...stars, i];
                    localStorage.stars = JSON.stringify(a);
                    S(a);
                  }}
                >
                  <Star fill={on ? "orange" : "none"} />
                </button>
              </article>
            );
          })}
        </div>
        {!list.length && (
          <p>
            {t(
              "No tools here. Try another category or search.|कोई टूल नहीं मिला। दूसरी श्रेणी चुनें।",
            )}
          </p>
        )}
      </main>
      {id >= 0 && <Panel id={id} t={t} close={() => I(-1)} />}
    </div>
  );
}
function Panel({
  id,
  t,
  close,
}: {
  id: number;
  t: (s: string) => string;
  close: () => void;
}) {
  const [v, V] = state(""),
    [out, O] = state(""),
    [err, E] = state(""),
    [busy, B] = state(false);
  const print = id === 9;
  async function run(f: FormData) {
    E("");
    O("");
    B(true);
    try {
      if (id === 12) {
        try {
          O(JSON.stringify(JSON.parse(v), null, 2));
        } catch {
          E(t("Enter valid JSON.|मान्य JSON डालें।"));
        }
      }
      if (id === 13) {
        try {
          O(
            f.get("mode") === "decode"
              ? decodeURIComponent(v)
              : encodeURIComponent(v),
          );
        } catch {
          E(t("Invalid URL encoding.|URL एन्कोडिंग अमान्य है।"));
        }
      }
      if (id === 14) {
        const hex = String(f.get("color"));
        const [r, g, b] = [1, 3, 5].map((start) =>
          parseInt(hex.slice(start, start + 2), 16),
        );
        O(`${hex.toUpperCase()} · rgb(${r}, ${g}, ${b})`);
      }
      const num = (k: string) => Number(f.get(k)),
        files = f.getAll("files") as File[];
      if (id === 0)
        O(await (await import("qrcode")).default.toDataURL(v, { width: 512 }));
      if (id === 3)
        O(
          Array.from(
            crypto.getRandomValues(new Uint8Array(num("length"))),
            (x) =>
              "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@"[
                x % 64
              ],
          ).join(""),
        );
      if (id === 5) {
        const r = num("rate") / 1200,
          n = num("months");
        O(
          "₹ " +
            (num("amount") * (r ? r / (1 - (1 + r) ** -n) : 1 / n)).toFixed(2),
        );
      }
      if (id === 7) {
        speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(v);
        u.lang = /[ऀ-ॿ]/.test(v) ? "hi-IN" : "en-US";
        speechSynthesis.speak(u);
      }
      if (print) window.print();
      if (id === 2 || id === 4) {
        const { PDFDocument } = await import("pdf-lib"),
          pdf = await PDFDocument.create();
        for (const file of files) {
          if (id === 2) {
            const src = await PDFDocument.load(await file.arrayBuffer());
            for (const p of await pdf.copyPages(src, src.getPageIndices()))
              pdf.addPage(p);
          } else {
            const img = await createImageBitmap(file),
              c = document.createElement("canvas");
            c.width = img.width;
            c.height = img.height;
            c.getContext("2d")!.drawImage(img, 0, 0);
            img.close();
            const pic = await pdf.embedPng(c.toDataURL());
            pdf.addPage([pic.width, pic.height]).drawImage(pic);
          }
        }
        O(await pdf.saveAsBase64({ dataUri: true }));
      }
      if ([1, 10, 11].includes(id)) {
        const img = await createImageBitmap(files[0]),
          c = document.createElement("canvas"),
          ctx = c.getContext("2d")!,
          w = (c.width = id === 10 ? 1280 : img.width),
          h = (c.height = id === 10 ? 720 : img.height),
          s = Math.max(w / img.width, h / img.height);
        ctx.drawImage(
          img,
          (w - img.width * s) / 2,
          (h - img.height * s) / 2,
          img.width * s,
          img.height * s,
        );
        img.close();
        if (id === 10) {
          ctx.fillStyle = "#0009";
          ctx.fillRect(0, 500, w, 220);
          ctx.fillStyle = "white";
          ctx.font = "bold 86px sans-serif";
          ctx.fillText(v, 50, 640, 1180);
        }
        if (id === 11) {
          const pixels = ctx.getImageData(0, 0, w, h),
            d = pixels.data,
            r = d[0],
            g = d[1],
            b = d[2],
            tol = num("tol");
          for (let j = 0; j < d.length; j += 4)
            if (Math.hypot(d[j] - r, d[j + 1] - g, d[j + 2] - b) <= tol)
              d[j + 3] = 0;
          ctx.putImageData(pixels, 0, 0);
        }
        O(
          id === 1
            ? c.toDataURL("image/jpeg", num("quality") / 100)
            : c.toDataURL(),
        );
      }
    } catch {
      E(
        t(
          "Check your input or try smaller, unlocked files.|इनपुट जांचें या छोटी, अनलॉक फ़ाइल चुनें।",
        ),
      );
    } finally {
      B(false);
    }
  }
  const number = (
    key: string,
    title: string,
    value: number,
    min = 0,
    max = 1e10,
    step = 1,
  ) => (
    <label>
      {t(title)}
      <input
        required
        type="number"
        name={key}
        min={min}
        max={max}
        step={step}
        defaultValue={value}
      />
    </label>
  );
  const actions = [
    "Generate QR|QR बनाएं",
    "Compress|छोटा करें",
    "Merge|जोड़ें",
    "Generate|बनाएं",
    "Create PDF|PDF बनाएं",
    "Calculate EMI|किस्त निकालें",
    "",
    "Speak|सुनें",
    "",
    "Print / Save PDF|प्रिंट / PDF",
    "Design|बनाएं",
    "Remove|हटाएं",
    "Format JSON|JSON सजाएं",
    "Convert URL|URL बदलें",
    "Convert Color|रंग बदलें",
  ];
  return (
    <dialog
      ref={(d) => {
        if (d && !d.open) d.showModal();
      }}
      onClose={close}
    >
      <button
        className="star"
        aria-label="Close"
        onClick={() => {
          if (id === 7) speechSynthesis.cancel();
          close();
        }}
      >
        <X />
      </button>
      <h2>{t(tools[id][2])}</h2>
      {dailyCalculators[id] ? (
        <DailyCalculator kind={dailyCalculators[id]} t={t} />
      ) : id === 15 ? (
        <PrivacyCleaner t={t} />
      ) : (
        <form
          onChange={() => O("")}
          onSubmit={(e) => {
            e.preventDefault();
            run(new FormData(e.currentTarget));
          }}
        >
          {[1, 2, 4, 10, 11].includes(id) && (
            <input
              required
              type="file"
              name="files"
              multiple={id === 2 || id === 4}
              accept={id === 2 ? "application/pdf" : "image/*"}
            />
          )}
          {[0, 6, 7, 8, 10, 12, 13].includes(id) && (
            <textarea
              required
              placeholder={t(
                id === 10 ? "Headline|शीर्षक" : "Enter text...|यहां लिखें...",
              )}
              value={v}
              onChange={(e) => V(e.target.value)}
            />
          )}
          {id === 13 && (
            <label>
              {t("Mode|मोड")}
              <select name="mode">
                <option value="encode">{t("Encode|एन्कोड")}</option>
                <option value="decode">{t("Decode|डीकोड")}</option>
              </select>
            </label>
          )}
          {id === 14 && (
            <label>
              {t("Color|रंग")}
              <input type="color" name="color" defaultValue="#6048df" />
            </label>
          )}
          {id === 1 && number("quality", "Quality %|गुणवत्ता %", 70, 1, 100)}
          {id === 3 && number("length", "Length|लंबाई", 20, 12, 128)}
          {id === 5 && (
            <>
              {number("amount", "Loan ₹|लोन ₹", 100000, 1)}
              {number("rate", "Annual %|वार्षिक %", 10, 0, 100, 0.01)}
              {number("months", "Months|महीने", 12, 1, 600)}
            </>
          )}
          {id === 6 && (
            <p>
              {v.trim() ? v.trim().split(/\s+/).length : 0} {t("words|शब्द")} ·{" "}
              {Array.from(v).length} {t("characters|अक्षर")}
            </p>
          )}
          {id === 8 && (
            <Markdown
              skipHtml
              allowedElements={[
                "p",
                "h1",
                "h2",
                "h3",
                "ul",
                "ol",
                "li",
                "strong",
                "em",
                "pre",
                "code",
                "blockquote",
                "hr",
              ]}
            >
              {v}
            </Markdown>
          )}
          {print &&
            [
              "Name|नाम",
              "Contact|संपर्क",
              "Summary|परिचय",
              "Experience|अनुभव",
              "Education|शिक्षा",
              "Skills|कौशल",
            ].map((s, i) => (
              <div key={s}>
                <h3>{t(s)}</h3>
                <div contentEditable className={"field f" + i} />
              </div>
            ))}
          {id === 11 && (
            <>
              <p>
                {t(
                  "Removes all pixels matching the top-left corner.|ऊपर बाएं कोने से मिलते सभी रंग हटेंगे।",
                )}
              </p>
              {number("tol", "Tolerance|रंग का अंतर", 35, 0, 440)}
            </>
          )}
          {actions[id] && (
            <button className="active" disabled={busy}>
              {busy ? "…" : t(actions[id])}
            </button>
          )}
          {id === 7 && (
            <button type="button" onClick={() => speechSynthesis.cancel()}>
              {t("Stop|रोकें")}
            </button>
          )}
          {err}
          {out &&
            ([0, 1, 2, 4, 10, 11].includes(id) && out.startsWith("data:") ? (
              <>
                {out.startsWith("data:image") && <img src={out} />}
                <a
                  download={
                    "ToolNest." +
                    (id === 1 ? "jpg" : [2, 4].includes(id) ? "pdf" : "png")
                  }
                  href={out}
                >
                  {t("Download|डाउनलोड")}
                </a>
              </>
            ) : (
              <output style={{ whiteSpace: "pre-wrap" }}>{out}</output>
            ))}
        </form>
      )}
    </dialog>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
