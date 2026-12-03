import Reveal from "@/components/Reveal";
import PhoneFrame from "@/components/PhoneFrame";

const shots = [
  { src: "/screens/real-quote-1.png", alt: "A real quote from Granite Carpentry on a phone: the job, the total of R3 850, how long the price is held and an Accept quote button", title: "The price, up top", caption: "The job, the total and how long the price holds, with a big Accept button." },
  { src: "/screens/real-quote-2.png", alt: "The same quote scrolled down: what is included, each line with its quantity and price, and the payment terms", title: "Every line is clear", caption: "What is included, each item with its price and the payment terms. No guessing." },
  { src: "/screens/real-quote-3.png", alt: "The bottom of the quote: why hire Granite Carpentry, photos of recent work and the business details", title: "Why hire you", caption: "Your photos, your guarantee and your details, so you look like the real thing." },
];

// A real quote that went to a real client, with the client's details blurred out. It sits on the home page so visitors see exactly what their clients would receive.
export default function RealQuoteSection() {
  return (
    <section aria-labelledby="real-quote-heading" className="bg-white px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
      <div className="mx-auto max-w-7xl text-yebo-deep">
        <Reveal>
          <p className="text-xs font-extrabold uppercase tracking-[.2em] text-yebo">A real quote, sent from Yebo</p>
          <h2 id="real-quote-heading" className="mt-4 max-w-3xl text-balance text-4xl font-extrabold leading-[.98] tracking-[-.05em] sm:text-6xl">This is what your client opens.</h2>
          <p className="mt-5 max-w-2xl text-pretty text-base leading-7 text-yebo-deep/70">Not a mock-up. This is a quote Granite Carpentry sent for a door job in Kempton Park, with the client&apos;s details blurred. One link, no app for the client to install, and a button to say yes.</p>
        </Reveal>
        <ul className="mt-12 grid gap-10 sm:grid-cols-3">
          {shots.map((s, i) => (
            <li key={s.src} className="flex flex-col items-center text-center">
              <Reveal>
                <div className="mx-auto w-[220px]"><PhoneFrame src={s.src} alt={s.alt} tone="light" priority={i === 0} /></div>
                <h3 className="mt-6 text-lg font-extrabold tracking-[-.02em]">{s.title}</h3>
                <p className="mx-auto mt-2 max-w-[17rem] text-sm leading-6 text-yebo-deep/70">{s.caption}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
