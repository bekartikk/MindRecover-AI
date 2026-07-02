import { Card } from "@/components/ui/card";

const faqs = [
  {
    question: "Is MindRecover AI a replacement for therapy or medical care?",
    answer:
      "No. It provides supportive guidance, routines, tracking, and early warning prompts. It is not a substitute for licensed medical, psychiatric, or crisis care."
  },
  {
    question: "Can people use it anonymously?",
    answer:
      "Yes. The product architecture supports anonymous mode so users can start privately and decide later whether to attach a standard account."
  },
  {
    question: "How does the AI adapt after relapse or panic?",
    answer:
      "The adaptation engine reviews recent check-ins, routines, symptoms, and stress signals to lower intensity, re-sequence tasks, and add support steps."
  },
  {
    question: "What happens if self-harm risk appears?",
    answer:
      "Emergency support banners, crisis resources, and human-care prompts surface immediately. The app should always guide people toward urgent real-world support."
  }
];

export function FAQ() {
  return (
    <section className="py-20">
      <div className="section-shell grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-cyan-100">FAQ</p>
          <h2 className="mt-3 font-display text-4xl font-semibold text-white">
            Calm answers to the big trust and safety questions.
          </h2>
        </div>
        <div className="grid gap-4">
          {faqs.map((item) => (
            <Card key={item.question}>
              <h3 className="font-display text-xl font-semibold text-white">{item.question}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-300">{item.answer}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
