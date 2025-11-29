/* eslint-disable @next/next/no-img-element */
"use client";

import { useMemo, useState } from "react";
import ReactMarkdown from "react-markdown";
import {
  BookOpenText,
  Compass,
  Languages,
  Loader2,
  Palette,
  Sparkles,
  Target,
} from "lucide-react";

type Mode = "lesson" | "story" | "ebook";

interface FormState {
  topic: string;
  grade: string;
  subject: string;
  language: string;
  culturalLens: string;
  keyPoints: string;
  vibe: string;
  creativity: number;
  duration: string;
  characters: string;
  values: string;
  chapters: number;
}

interface GenerationResponse {
  content: string;
  mode: Mode;
  source: "openai" | "mock";
}

const tools: Array<{
  id: Mode;
  name: string;
  description: string;
  icon: React.ElementType;
  accent: string;
}> = [
  {
    id: "lesson",
    name: "Lesson Spark",
    description:
      "Launch joyful lesson journeys with hooks, differentiation, and NEP-aligned outcomes.",
    icon: Sparkles,
    accent: "from-amber-500/90 to-orange-500/70",
  },
  {
    id: "story",
    name: "Story Weaver",
    description:
      "Storyboard vivid visual tales, dialogues, and art prompts to mesmerise your class.",
    icon: Palette,
    accent: "from-blue-500/90 to-cyan-400/70",
  },
  {
    id: "ebook",
    name: "Little Library",
    description:
      "Create printable mini ebooks with chapter beats, vocabulary, and home connections.",
    icon: BookOpenText,
    accent: "from-emerald-500/90 to-teal-400/70",
  },
];

const gradeOptions = [
  "Grade 1",
  "Grade 2",
  "Grade 3",
  "Grade 4",
  "Grade 5",
  "Multi-grade",
];

const subjectOptions = [
  "EVS",
  "Mathematics",
  "English",
  "Hindi",
  "Arts & Crafts",
  "Value Education",
  "General Knowledge",
];

const languageOptions = [
  "English",
  "Hindi",
  "Marathi",
  "Tamil",
  "Telugu",
  "Kannada",
  "Bengali",
  "Gujarati",
];

const vibeOptions = [
  "Playful & high-energy",
  "Inquiry-driven",
  "Mindful & calm",
  "Festival themed",
  "STEM meets Art",
];

const durationOptions = [
  "35 minutes",
  "40 minutes",
  "45 minutes",
  "60 minutes",
  "90 minutes",
];

const seedState: FormState = {
  topic: "Monsoon Marvels",
  grade: "Grade 3",
  subject: "EVS",
  language: "English",
  culturalLens: "Local traditions and nature",
  keyPoints: "Water cycle, kindness, sustainability",
  vibe: "Playful & high-energy",
  creativity: 0.7,
  duration: "40 minutes",
  characters: "A curious child, a talking cloud, grandparents",
  values: "Community, empathy, environmental care",
  chapters: 6,
};

const modePrompts: Record<
  Mode,
  { headline: string; helper: string; placeholder: string }
> = {
  lesson: {
    headline: "Spark a whole-class experience in minutes",
    helper:
      "Blend activity stations, quick assessments, and inclusive strategies the same day.",
    placeholder: "e.g. Exploring shapes using local craft patterns",
  },
  story: {
    headline: "Turn simple ideas into visual adventures",
    helper:
      "Outline scenes, dialogues, and art prompts ready for assembly in slides or video.",
    placeholder: "e.g. A kite that learns to listen to the wind",
  },
  ebook: {
    headline: "Build printable mini books for eager readers",
    helper:
      "Craft chapter arcs, vocabulary bridges, and family activities to extend learning.",
    placeholder: "e.g. Little inventors of the neighbourhood",
  },
};

export default function HomePage() {
  const [mode, setMode] = useState<Mode>("lesson");
  const [form, setForm] = useState<FormState>(seedState);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [response, setResponse] = useState<GenerationResponse | null>(null);

  const creativityLabel = useMemo(() => {
    if (form.creativity <= 0.3) return "Structured";
    if (form.creativity <= 0.6) return "Balanced";
    if (form.creativity <= 0.85) return "Imaginative";
    return "Wildly creative";
  }, [form.creativity]);

  const handleInputChange = (
    key: keyof FormState,
    value: string | number,
  ) => {
    setForm((prev) => ({
      ...prev,
      [key]:
        key === "creativity"
          ? typeof value === "number"
            ? value
            : Number.parseFloat(value as string)
          : key === "chapters"
          ? typeof value === "number"
            ? value
            : Number.parseInt(value as string, 10)
          : value,
    }));
  };

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const payload = {
        mode,
        ...form,
      };

      const res = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const data = (await res.json()) as { error?: string };
        throw new Error(data.error || "Request failed");
      }

      const data = (await res.json()) as GenerationResponse;
      setResponse(data);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setIsLoading(false);
    }
  }

  const tool = tools.find((item) => item.id === mode);

  return (
    <div className="mx-auto flex min-h-screen max-w-6xl flex-col gap-12 px-4 py-10 sm:px-6 lg:px-10">
      <header className="glass-panel relative overflow-hidden rounded-3xl px-8 py-10 shadow-lg lg:px-12">
        <div className="absolute inset-y-0 right-0 hidden h-full w-1/3 bg-gradient-to-br from-cyan-400/10 to-emerald-300/20 blur-3xl lg:block" />
        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl space-y-4">
            <div className="inline-flex items-center gap-3 rounded-full border border-white/40 bg-white/60 px-4 py-2 text-sm font-medium text-slate-700 shadow-sm backdrop-blur lg:bg-white/30">
              <span className="inline-block h-2 w-2 rounded-full bg-emerald-500" />
              AI copilot for Indian primary teachers
            </div>
            <h1 className="text-balance font-display text-4xl font-semibold text-slate-900 sm:text-5xl">
              Meet Nandini — your creative partner for classrooms full of wonder
            </h1>
            <p className="text-lg text-slate-600 sm:text-xl">
              Generate playful lesson sparks, visual stories, and printable kids
              ebooks tuned to your grade, subject, and local culture. Designed
              for NEP-aligned classrooms across India.
            </p>
            <div className="flex flex-wrap items-center gap-4 text-sm text-slate-600">
              <span className="inline-flex items-center gap-2 rounded-full bg-amber-100 px-4 py-2 font-medium text-amber-700">
                <Sparkles className="h-4 w-4" />
                Lesson journeys in <strong>under 2 minutes</strong>
              </span>
              <span className="hidden items-center gap-2 rounded-full bg-sky-100 px-4 py-2 font-medium text-sky-700 sm:inline-flex">
                <Compass className="h-4 w-4" />
                Culturally rooted inspiration
              </span>
            </div>
          </div>
          <img
            src="/teacher-celebration.svg"
            alt="Teacher celebrating with students"
            className="mx-auto w-3/4 max-w-sm drop-shadow-xl lg:w-full"
          />
        </div>
      </header>

      <section>
        <div className="mb-6 flex items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-semibold text-slate-900">
              Choose your creative boost
            </h2>
            <p className="text-sm text-slate-600">
              Toggle between lesson sparks, visual stories, or printable books —
              everything tailored for your learners.
            </p>
          </div>
        </div>
        <div className="grid gap-5 lg:grid-cols-3">
          {tools.map(({ id, name, description, icon: Icon, accent }) => {
            const isActive = id === mode;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setMode(id)}
                className={`group relative overflow-hidden rounded-2xl border border-transparent bg-white/70 p-6 text-left transition-all hover:-translate-y-1 hover:shadow-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-800 ${
                  isActive
                    ? "border-slate-900 shadow-lg ring-2 ring-slate-900/50"
                    : ""
                }`}
              >
                <div
                  className={`absolute inset-x-0 top-0 h-32 bg-gradient-to-br ${accent} opacity-80 blur-2xl transition group-hover:opacity-100`}
                />
                <div className="relative flex items-start gap-4">
                  <div className="rounded-2xl bg-white/90 p-3 shadow-md">
                    <Icon className="h-6 w-6 text-slate-900" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-slate-900">
                      {name}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600">{description}</p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      <section className="glass-panel grid gap-10 rounded-3xl px-8 py-10 shadow-xl lg:grid-cols-[1.05fr_0.95fr] lg:px-12">
        <div>
          <div className="mb-6 flex items-center gap-3 text-slate-700">
            <Target className="h-5 w-5 text-emerald-600" />
            <span className="text-sm font-semibold uppercase tracking-wide">
              {tool?.name}
            </span>
          </div>
          <h3 className="font-display text-2xl font-semibold text-slate-900">
            {modePrompts[mode].headline}
          </h3>
          <p className="mt-2 text-sm text-slate-600">
            {modePrompts[mode].helper}
          </p>

          <form className="mt-8 space-y-7" onSubmit={handleSubmit}>
            <div className="grid gap-4 md:grid-cols-2">
              <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
                Theme or concept
                <input
                  name="topic"
                  value={form.topic}
                  onChange={(event) =>
                    handleInputChange("topic", event.target.value)
                  }
                  placeholder={modePrompts[mode].placeholder}
                  className="rounded-xl border border-slate-200 bg-white/70 px-4 py-3 text-base text-slate-800 shadow-sm outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-300"
                  required
                />
              </label>
              <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
                Language of delivery
                <select
                  name="language"
                  value={form.language}
                  onChange={(event) =>
                    handleInputChange("language", event.target.value)
                  }
                  className="rounded-xl border border-slate-200 bg-white/70 px-4 py-3 text-base text-slate-800 shadow-sm focus:border-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-300"
                >
                  {languageOptions.map((option) => (
                    <option key={option}>{option}</option>
                  ))}
                </select>
              </label>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
                Grade band
                <select
                  name="grade"
                  value={form.grade}
                  onChange={(event) =>
                    handleInputChange("grade", event.target.value)
                  }
                  className="rounded-xl border border-slate-200 bg-white/70 px-4 py-3 text-base text-slate-800 shadow-sm focus:border-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-300"
                >
                  {gradeOptions.map((option) => (
                    <option key={option}>{option}</option>
                  ))}
                </select>
              </label>
              <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
                Subject focus
                <select
                  name="subject"
                  value={form.subject}
                  onChange={(event) =>
                    handleInputChange("subject", event.target.value)
                  }
                  className="rounded-xl border border-slate-200 bg-white/70 px-4 py-3 text-base text-slate-800 shadow-sm focus:border-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-300"
                >
                  {subjectOptions.map((option) => (
                    <option key={option}>{option}</option>
                  ))}
                </select>
              </label>
              <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
                Session duration
                <select
                  name="duration"
                  value={form.duration}
                  onChange={(event) =>
                    handleInputChange("duration", event.target.value)
                  }
                  className="rounded-xl border border-slate-200 bg-white/70 px-4 py-3 text-base text-slate-800 shadow-sm focus:border-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-300"
                >
                  {durationOptions.map((option) => (
                    <option key={option}>{option}</option>
                  ))}
                </select>
              </label>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
                Cultural or local flavour
                <input
                  name="culturalLens"
                  value={form.culturalLens}
                  onChange={(event) =>
                    handleInputChange("culturalLens", event.target.value)
                  }
                  placeholder="e.g. Monsoon in Kerala, Eco clubs, local art forms"
                  className="rounded-xl border border-slate-200 bg-white/70 px-4 py-3 text-base text-slate-800 shadow-sm outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-300"
                />
              </label>
              <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
                Must-have highlights
                <input
                  name="keyPoints"
                  value={form.keyPoints}
                  onChange={(event) =>
                    handleInputChange("keyPoints", event.target.value)
                  }
                  placeholder="e.g. Vocabulary words, NEP competency, SDG link"
                  className="rounded-xl border border-slate-200 bg-white/70 px-4 py-3 text-base text-slate-800 shadow-sm outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-300"
                />
              </label>
            </div>

            {mode === "story" && (
              <div className="grid gap-4 md:grid-cols-2">
                <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
                  Characters & setting
                  <input
                    name="characters"
                    value={form.characters}
                    onChange={(event) =>
                      handleInputChange("characters", event.target.value)
                    }
                    placeholder="e.g. Siblings, river spirit, bustling bazaar"
                    className="rounded-xl border border-slate-200 bg-white/70 px-4 py-3 text-base text-slate-800 shadow-sm outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-300"
                  />
                </label>
                <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
                  Values or themes
                  <input
                    name="values"
                    value={form.values}
                    onChange={(event) =>
                      handleInputChange("values", event.target.value)
                    }
                    placeholder="e.g. Courage, collaboration, sustainability"
                    className="rounded-xl border border-slate-200 bg-white/70 px-4 py-3 text-base text-slate-800 shadow-sm outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-300"
                  />
                </label>
              </div>
            )}

            {mode === "ebook" && (
              <div className="grid gap-4 md:grid-cols-2">
                <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
                  Chapters
                  <input
                    type="number"
                    min={3}
                    max={12}
                    value={form.chapters}
                    onChange={(event) =>
                      handleInputChange("chapters", event.target.value)
                    }
                    className="rounded-xl border border-slate-200 bg-white/70 px-4 py-3 text-base text-slate-800 shadow-sm outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-300"
                  />
                </label>
                <div className="rounded-2xl border border-dashed border-emerald-300 bg-emerald-50/70 px-4 py-3 text-sm text-emerald-700">
                  Encourage bilingual hints and inclusive reading cues for
                  emerging readers.
                </div>
              </div>
            )}

            <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_auto]">
              <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
                Learning vibe
                <select
                  name="vibe"
                  value={form.vibe}
                  onChange={(event) =>
                    handleInputChange("vibe", event.target.value)
                  }
                  className="rounded-xl border border-slate-200 bg-white/70 px-4 py-3 text-base text-slate-800 shadow-sm focus:border-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-300"
                >
                  {vibeOptions.map((option) => (
                    <option key={option}>{option}</option>
                  ))}
                </select>
              </label>
              <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
                Creativity
                <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white/70 px-4 py-3 shadow-sm">
                  <Sparkles className="h-4 w-4 text-amber-500" />
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.1}
                    value={form.creativity}
                    onChange={(event) =>
                      handleInputChange("creativity", event.target.value)
                    }
                    className="h-1 flex-1 cursor-pointer appearance-none rounded-full bg-gradient-to-r from-blue-200 via-emerald-300 to-amber-400"
                  />
                  <span className="text-xs font-medium uppercase tracking-wide text-slate-700">
                    {creativityLabel}
                  </span>
                </div>
              </label>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-slate-500">
                <Languages className="h-4 w-4 text-slate-400" />
                Supports multilingual prompts & inclusive strategies
              </div>
              <button
                type="submit"
                disabled={isLoading}
                className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-slate-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Dreaming up ideas...
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4" />
                    Generate magic
                  </>
                )}
              </button>
            </div>

            {error && (
              <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
                {error}
              </div>
            )}
          </form>
        </div>

        <div className="flex flex-col gap-6 rounded-3xl border border-white/40 bg-white/60 p-6 shadow-inner backdrop-blur lg:p-8">
          <div>
            <h4 className="font-display text-xl font-semibold text-slate-900">
              Your classroom-ready blueprint
            </h4>
            <p className="mt-1 text-sm text-slate-600">
              We deliver Markdown you can paste into Google Docs, Keynote, or
              Canva. Try saving the output as a PDF or slides.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 text-sm text-slate-600">
            <p className="font-semibold text-slate-800">Rapid ideas:</p>
            <ul className="mt-2 space-y-1">
              <li>
                • Blend a storytelling circle with a design challenge in under
                45 minutes.
              </li>
              <li>
                • Use local festivals or community heroes to anchor every
                concept.
              </li>
              <li>
                • Add bilingual word walls and inclusive prompts instantly.
              </li>
            </ul>
          </div>

          <div className="flex-1 overflow-hidden rounded-2xl border border-slate-200 bg-white/70 shadow-inner">
            {response ? (
              <article className="h-full max-h-[520px] overflow-y-auto px-5 py-6 text-sm leading-relaxed text-slate-800">
                <div className="prose max-w-none">
                  <ReactMarkdown>{response.content}</ReactMarkdown>
                </div>
              </article>
            ) : (
              <div className="flex h-full max-h-[520px] flex-col items-center justify-center gap-4 px-6 text-center text-sm text-slate-500">
                <BookOpenText className="h-10 w-10 text-slate-400" />
                <p>
                  Fill in your classroom context and tap{" "}
                  <span className="font-semibold text-slate-700">
                    Generate magic
                  </span>{" "}
                  to receive a complete plan instantly.
                </p>
              </div>
            )}
          </div>

          {response && (
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-5 py-4 text-sm text-emerald-700">
              <p className="font-semibold text-emerald-800">
                Ready for next steps
              </p>
              <p className="mt-1">
                {response.source === "openai"
                  ? "Generated using the live intelligence model. Give it a quick review and adapt to your classroom voice."
                  : "Built using the offline creative template. Add your own flavour or connect an OpenAI key for richer drafts."}
              </p>
            </div>
          )}
        </div>
      </section>

      <section className="mb-10 grid gap-6 md:grid-cols-3">
        <div className="rounded-3xl border border-transparent bg-white/70 p-6 shadow-lg">
          <h4 className="font-display text-xl font-semibold text-slate-900">
            Classroom-ready
          </h4>
          <p className="mt-2 text-sm text-slate-600">
            Aligns to NEP competencies with built-in formative checks and
            inclusive scaffolds for mixed-ability groups.
          </p>
        </div>
        <div className="rounded-3xl border border-transparent bg-white/70 p-6 shadow-lg">
          <h4 className="font-display text-xl font-semibold text-slate-900">
            Visual storytelling
          </h4>
          <p className="mt-2 text-sm text-slate-600">
            Receive scene-by-scene prompts, illustration cues, and art ideas to
            plug into PPTs, Canva, or Flipgrid.
          </p>
        </div>
        <div className="rounded-3xl border border-transparent bg-white/70 p-6 shadow-lg">
          <h4 className="font-display text-xl font-semibold text-slate-900">
            Print & share ebooks
          </h4>
          <p className="mt-2 text-sm text-slate-600">
            Export as PDF, convert to bilingual story cards, or collaborate with
            your school&apos;s WhatsApp groups.
          </p>
        </div>
      </section>
    </div>
  );
}
