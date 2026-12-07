"use client";
import { useState } from "react";
import { X, ExternalLink, Leaf } from "lucide-react";
import { plantType, BEFORE, STEPS, storeLinks, youtubeLink, guideText, nameOf } from "./lib";
import { isInvasivePlant, swapTarget } from "./catalog";

const btn = "px-4 py-2 rounded-xl text-xs font-bold cursor-pointer inline-flex items-center gap-1.5";
const solid = `${btn} bg-[#1E7848] hover:bg-[#18633B] text-white`;
const outline = `${btn} border border-[#D4DDD2] text-[#132A1E] hover:bg-[#F6F8F5]`;

/** Button that only exists for invasive plants. Non-invasive plants render nothing. */
export function SwapTrigger({ plant, catalog, onOpen }) {
  if (!isInvasivePlant(plant, catalog)) return null;
  return (
    <button type="button" onClick={() => onOpen(plant)} className={`${solid} mt-2`}>
      <Leaf className="w-3.5 h-3.5" />
      Replace with a native
    </button>
  );
}

/** natives -> buy -> guide, shown as a modal. */
export default function SwapFlow({ plant, catalog, fallbackNatives, onClose, onDone }) {
  const invasive = swapTarget(plant, catalog, fallbackNatives);
  const [step, setStep] = useState("natives");
  const [native, setNative] = useState(null);
  const [where, setWhere] = useState("");

  const download = () => {
    const url = URL.createObjectURL(new Blob([guideText(invasive, native) + "\n"], { type: "text/plain" }));
    const a = Object.assign(document.createElement("a"), {
      href: url,
      download: `planting_guide_${native.sci.replace(/ /g, "_")}.txt`,
    });
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
      <div className="bg-white border border-[#E4EAE2] rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 shadow-xl space-y-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="px-2.5 py-0.5 rounded-full bg-[#FBECE9] text-[#B84435] text-[11px] font-bold">
              Invasive detected
            </span>
            <h2 className="text-xl font-bold text-[#132A1E] mt-1.5">Replace {invasive.common}</h2>
            <div className="text-[11px] italic text-[#647469]">{invasive.sci}</div>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg text-[#6B7B70] hover:bg-[#F6F8F5]" aria-label="Close">
            <X className="w-5 h-5" />
          </button>
        </div>

        {step === "natives" && (
          <>
            <h3 className="text-sm font-bold text-[#132A1E]">Choose a native to plant instead</h3>
            {invasive.natives.length === 0 ? (
              <p className="text-xs text-[#5B6B61]">
                We don&apos;t have native replacements for this plant yet. Ask your local native plant nursery or the
                Ask Gemini Botanist box for options suited to your site.
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {invasive.natives.map((n) => (
                  <div key={n.sci} className="p-4 rounded-xl bg-[#F6F8F5] border border-[#E4EAE2] space-y-1">
                    <div className="text-sm font-bold text-[#132A1E]">{nameOf(n)}</div>
                    <div className="text-[11px] italic text-[#647469]">{n.sci}</div>
                    <div className="flex gap-1.5 flex-wrap">
                      <span className="text-[11px] px-2 py-0.5 rounded-full bg-white border border-[#E4EAE2] text-[#647469]">
                        {plantType(n.sci)}
                      </span>
                      <span className="text-[11px] px-2 py-0.5 rounded-full bg-white border border-[#E4EAE2] text-[#647469]">
                        {n.basis === "published guide" ? "in a published guide" : n.basis === "curated" ? "curated pick" : n.basis}
                      </span>
                    </div>
                    <button className={`${solid} mt-1`} onClick={() => { setNative(n); setStep("buy"); }}>
                      Choose this one
                    </button>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {step === "buy" && (
          <>
            <h3 className="text-sm font-bold text-[#132A1E]">Where to buy {nameOf(native)}</h3>
            <label className="text-xs text-[#647469] block" htmlFor="swap-zip">
              Your ZIP or town (optional, makes the nursery search local)
            </label>
            <input
              id="swap-zip"
              value={where}
              onChange={(e) => setWhere(e.target.value)}
              placeholder="e.g. 01721"
              className="w-full max-w-[240px] px-3 py-2 rounded-xl border border-[#D4DDD2] text-xs"
            />
            <div className="flex flex-wrap gap-2">
              {storeLinks(native, where.trim()).map((l) => (
                <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer" className={outline}>
                  {l.label} <ExternalLink className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>
            <p className="text-[11px] text-[#647469]">
              These open searches; stock isn&apos;t checked. Ask for the species by its scientific name and avoid
              cultivars and non-native look-alikes.
            </p>
            <div className="flex justify-between pt-1">
              <button className={outline} onClick={() => setStep("natives")}>Back</button>
              <button className={solid} onClick={() => setStep("guide")}>I have my plant, show me how to plant it</button>
            </div>
          </>
        )}

        {step === "guide" && (
          <>
            <h3 className="text-sm font-bold text-[#132A1E]">Planting guide: {nameOf(native)}</h3>
            <p className="text-[11px] text-[#647469]">
              General {plantType(native.sci)} guide; the plant tag and nursery staff know your exact site needs.
            </p>
            <div className="text-xs font-bold text-[#132A1E]">Before you plant</div>
            <ol className="list-decimal pl-5 space-y-1.5 text-xs text-[#132A1E]">
              {BEFORE.map((s) => <li key={s}>{s}</li>)}
            </ol>
            <div className="text-xs font-bold text-[#132A1E]">Planting steps</div>
            <ol className="list-decimal pl-5 space-y-1.5 text-xs text-[#132A1E]">
              {STEPS[plantType(native.sci)].map((s) => <li key={s}>{s}</li>)}
            </ol>
            <div className="flex flex-wrap gap-2 pt-1">
              <a href={youtubeLink(native)} target="_blank" rel="noopener noreferrer" className={solid}>
                Find videos on YouTube <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <button className={outline} onClick={download}>Download as .txt</button>
              <button
                className={outline}
                onClick={() => { onDone?.(`Planting guide ready for ${nameOf(native)}.`); onClose(); }}
              >
                Done
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
