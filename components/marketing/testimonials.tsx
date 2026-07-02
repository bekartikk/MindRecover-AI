import { Card } from "@/components/ui/card";

const testimonials = [
  {
    name: "Aman, 27",
    quote:
      "It felt like a thoughtful coach instead of a guilt machine. The plan adapted on bad days instead of punishing me."
  },
  {
    name: "Sara, 31",
    quote:
      "The privacy messaging mattered. I finally wrote honestly about panic, sleep, and social media spirals."
  },
  {
    name: "Jules, 24",
    quote:
      "The dashboard made emotional data feel understandable, and the AI chat helped me through late-night relapse urges."
  }
];

export function Testimonials() {
  return (
    <section className="py-20">
      <div className="section-shell">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-cyan-100">User trust</p>
            <h2 className="mt-3 font-display text-4xl font-semibold text-white">Designed to feel safe, warm, and human.</h2>
          </div>
          <p className="max-w-xl text-sm leading-7 text-slate-300">
            Example testimonials for the production seed experience. Replace with verified user stories before launch.
          </p>
        </div>
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {testimonials.map((item) => (
            <Card key={item.name}>
              <p className="text-lg leading-8 text-slate-100">“{item.quote}”</p>
              <p className="mt-6 text-sm text-cyan-100">{item.name}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
