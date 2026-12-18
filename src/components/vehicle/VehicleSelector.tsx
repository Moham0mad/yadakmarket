"use client";

import { Button } from "@/components/ui/Button";
import { ChevronLeftIcon } from "@/components/ui/Icons";
import { sampleVehicleMakes } from "@/lib/sample-data";
import { useMemo, useState } from "react";

type Step = "make" | "model" | "year" | "trim";

export function VehicleSelector() {
  const [makeId, setMakeId] = useState("");
  const [modelId, setModelId] = useState("");
  const [year, setYear] = useState("");
  const [trim, setTrim] = useState("");

  const make = sampleVehicleMakes.find((m) => m.id === makeId);
  const model = make?.models.find((m) => m.id === modelId);

  const years = useMemo(() => [...(model?.years ?? [])].reverse(), [model]);
  const trims = model?.trims ?? [];
  const isComplete = Boolean(make && model && year && (trims.length === 0 || trim));

  function reset(step: Step) {
    if (step === "make") {
      setMakeId("");
      setModelId("");
      setYear("");
      setTrim("");
    } else if (step === "model") {
      setModelId("");
      setYear("");
      setTrim("");
    } else if (step === "year") {
      setYear("");
      setTrim("");
    } else {
      setTrim("");
    }
  }

  const selectClasses =
    "h-11 w-full rounded-xl border border-navy-100 bg-white px-3 text-sm text-navy-800 outline-none transition-colors duration-fast focus:border-navy-400 disabled:bg-surface disabled:text-navy-200";

  const summary = [make?.name, model?.name, year && `سال ${year}`, trim]
    .filter(Boolean)
    .join(" ");

  return (
    <section
      aria-label="جستجوی قطعه بر اساس خودرو"
      className="container-page mt-6"
    >
      <div className="rounded-panel bg-navy-800 p-4 text-white md:p-6">
        <div className="mb-4 flex items-center justify-between gap-3">
          <h2 className="text-base font-bold md:text-lg">
            جستجوی قطعه بر اساس خودرو
          </h2>
          <span className="hidden text-xs text-white/60 md:block">
            خودروی خود را انتخاب کنید تا فقط قطعات سازگار نمایش داده شود
          </span>
        </div>

        <div className="grid gap-3 md:grid-cols-4">
          <select
            aria-label="شرکت سازنده"
            value={makeId}
            onChange={(e) => {
              reset("make");
              setMakeId(e.target.value);
            }}
            className={selectClasses}
          >
            <option value="">۱. شرکت سازنده</option>
            {sampleVehicleMakes.map((m) => (
              <option key={m.id} value={m.id}>
                {m.name}
              </option>
            ))}
          </select>

          <select
            aria-label="مدل خودرو"
            value={modelId}
            onChange={(e) => {
              reset("model");
              setModelId(e.target.value);
            }}
            disabled={!make}
            className={selectClasses}
          >
            <option value="">۲. مدل خودرو</option>
            {make?.models.map((m) => (
              <option key={m.id} value={m.id}>
                {m.name}
              </option>
            ))}
          </select>

          <select
            aria-label="سال ساخت"
            value={year}
            onChange={(e) => {
              reset("year");
              setYear(e.target.value);
            }}
            disabled={!model}
            className={selectClasses}
          >
            <option value="">۳. سال ساخت</option>
            {years.map((y) => (
              <option key={y} value={String(y)}>
                سال {y.toLocaleString("fa-IR")}
              </option>
            ))}
          </select>

          <select
            aria-label="تیپ یا موتور"
            value={trim}
            onChange={(e) => setTrim(e.target.value)}
            disabled={trims.length === 0}
            className={selectClasses}
          >
            <option value="">
              ۴. تیپ / موتور {trims.length === 0 ? "(لازم نیست)" : ""}
            </option>
            {trims.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-white/80" aria-live="polite">
            {isComplete ? (
              <>
                خودروی انتخابی شما:{" "}
                <span className="font-bold text-accent">{summary}</span>
              </>
            ) : (
              "برای نمایش قطعات سازگار، انتخاب خودرو را کامل کنید."
            )}
          </p>

          <div className="flex items-center gap-2">
            {(makeId || modelId || year || trim) && (
              <button
                type="button"
                onClick={() => reset("make")}
                className="rounded-xl border border-white/25 px-4 py-2.5 text-sm font-medium transition-colors duration-fast hover:bg-white/10"
              >
                تغییر خودرو
              </button>
            )}
            <Button
              size="md"
              disabled={!isComplete}
              className="md:px-8"
              title={
                isComplete
                  ? undefined
                  : "صفحه قطعات سازگار در مرحله جستجو (مرحله پنجم) فعال می‌شود"
              }
            >
              مشاهده قطعات سازگار
              <ChevronLeftIcon className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
