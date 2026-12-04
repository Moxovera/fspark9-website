import { defineArrayMember, defineField, defineType } from "sanity";
import { group, ls, lsList, lt, singletonTitle } from "./fields";

// Ücretsiz Ön Kontrol penceresi (tekil). Hero butonu, mobil alt çubuk ve
// sitedeki her "Ücretsiz Ön Kontrol" çağrısı aynı pencereyi açar. Puan:
// A = 2, B = 1, C = 0; alan 0-4, toplam 0-20.

const question = defineArrayMember({
  type: "object",
  name: "quickCheckQuestion",
  fields: [
    defineField({
      name: "area",
      title: "Area (0-4)",
      type: "number",
      description: "Bu türün Areas listesindeki sıra: 0 ilk alan, 4 son alan.",
      validation: (r) => r.required().integer().min(0).max(4),
    }),
    lt("text", "Question"),
    ls("answerA", "Answer A (2 points, optional)", { description: "Boşsa varsayılan: Evet / Yes." }),
    ls("answerB", "Answer B (1 point, optional)", { description: "Boşsa varsayılan: Kısmen / Partly." }),
    ls("answerC", "Answer C (0 points, optional)", { description: "Boşsa varsayılan: Hayır ya da bilmiyorum." }),
    lt("note", "Note (optional)", { description: "Doluysa sonuçta, bu alanın en düşük puanlı sorusuysa alan notu yerine görünür." }),
    lt("firstStep", "First step (optional)"),
  ],
  preview: {
    select: { title: "text.tr", area: "area" },
    prepare: ({ title, area }: { title?: string; area?: number }) => ({ title, subtitle: `Area ${area ?? "?"}` }),
  },
});

const kind = defineArrayMember({
  type: "object",
  name: "quickCheckKind",
  fields: [
    defineField({
      name: "key",
      title: "Key",
      type: "string",
      options: { list: ["fintech", "bank", "company"] },
      validation: (r) => r.required(),
    }),
    ls("title", "Choice card title"),
    ls("description", "Choice card text"),
    ls("introTitle", "Intro title"),
    defineField({
      name: "areas",
      title: "Areas (exactly 5)",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "quickCheckArea",
          fields: [ls("name", "Name"), lt("note", "Note")],
          preview: { select: { title: "name.tr", subtitle: "note.tr" } },
        }),
      ],
      validation: (r) => r.length(5),
    }),
    defineField({ name: "questions", title: "Questions (exactly 10)", type: "array", of: [question], validation: (r) => r.length(10) }),
  ],
  preview: { select: { title: "title.tr", subtitle: "key" } },
});

export default defineType({
  name: "quickCheck",
  title: "Quick Check",
  type: "document",
  groups: [
    { name: "ui", title: "Window texts", default: true },
    { name: "kinds", title: "Questions" },
    { name: "result", title: "Result" },
  ],
  fields: [
    singletonTitle("Ön Kontrol"),
    group(
      "ui",
      "Window texts",
      [
        ls("triggerLabel", "Open button (mobile bar)"),
        ls("eyebrow", "Top label"),
        ls("chooseTitle", "Choice title"),
        ls("chooseText", "Choice text"),
        ls("areasIntro", "Areas intro"),
        ls("getTitle", "What you'll get: title"),
        lsList("getItems", "What you'll get: items"),
        ls("introNote", "Note line"),
        ls("startLabel", "Start button"),
        ls("changeLabel", "Change choice"),
        ls("counter", "Counter", { description: "{n} soru numarasıyla değişir, ör. Soru {n} / 10." }),
        ls("answerA", "Default answer A"),
        ls("answerB", "Default answer B"),
        ls("answerC", "Default answer C"),
        ls("prevLabel", "Previous question"),
        ls("backLabel", "Back (first question)"),
        ls("weakestTitle", "Weakest spots title"),
        ls("firstStepLabel", "First step label", { description: "Bir soruya ilk adım yazılınca sonuçta önünde görünür." }),
        ls("emailLabel", "Email label"),
        ls("emailPlaceholder", "Email placeholder"),
        ls("sendLabel", "Send button"),
        lt("consentText", "Consent line"),
        ls("privacyLabel", "Privacy link"),
        ls("successText", "Sent"),
        ls("errorText", "Error"),
        ls("resultCta", "Result button", { description: "Randevu penceresini açar." }),
        ls("restartLabel", "Start over"),
        ls("closeLabel", "Close (screen readers)"),
      ],
      { group: "ui" },
    ),
    defineField({ name: "kinds", title: "Kinds", type: "array", of: [kind], group: "kinds", validation: (r) => r.length(3) }),
    group("resultLabels", "Result labels", [ls("low", "Low (0 to Low max)"), ls("mid", "Mid"), ls("high", "High")], { group: "result" }),
    group(
      "thresholds",
      "Thresholds",
      [
        defineField({ name: "lowMax", title: "Low max", type: "number", initialValue: 8 }),
        defineField({ name: "midMax", title: "Mid max", type: "number", initialValue: 14 }),
      ],
      { group: "result" },
    ),
  ],
  preview: { prepare: () => ({ title: "Ön Kontrol" }) },
});
