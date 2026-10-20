import { notFound } from "next/navigation";

// About is hidden until Steady Money supplies its own content.
// To restore: render <About /> from "@/views/About" (needs a Steady Money rewrite first).
export default function AboutPage() {
    notFound();
}
