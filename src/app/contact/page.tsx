import type { Metadata } from "next";
import ContactPage from "@/components/home/ContactPage";

export const metadata: Metadata = {
  title: "The Conversation | Ashish Chaudhary",
};

export default function ContactRoute() {
  return (
    <main>
      <ContactPage />
    </main>
  );
}
