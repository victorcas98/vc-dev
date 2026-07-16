import ContactForm from "@/components/contact/ContactForm";
import SocialLinks from "@/components/contact/SocialLinks";

export default function ContactPage() {
  return (
    <main className="flex lg:flex-row flex-col gap-6 px-4 justify-evenly w-full my-10">
        <ContactForm />
        <SocialLinks />
    </main>
  );
}