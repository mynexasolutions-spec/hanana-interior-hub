import { ArrowRight, Plus } from "lucide-react";
import { faqs } from "@/lib/site";
import QuoteButton from "./QuoteButton";
import Reveal from "./Reveal";

/** The shared `name` keeps one answer open at a time, without any script. */
export default function Faq() {
  return (
    <section className="section wrap faq" id="faqs">
      <Reveal from="left" className="prose">
        <h2>Frequently Asked Questions</h2>
        <p>Can’t find your answer here? Send us your question and we will help you.</p>
        <QuoteButton className="btn btn-green">
          Ask Us <ArrowRight size={18} />
        </QuoteButton>
      </Reveal>
      <Reveal delay={100}>
        {faqs.map(({ question, answer }, i) => (
          <details key={question} name="faq" open={i === 0}>
            <summary>
              {question}
              <Plus size={22} aria-hidden="true" />
            </summary>
            <p>{answer}</p>
          </details>
        ))}
      </Reveal>
    </section>
  );
}
