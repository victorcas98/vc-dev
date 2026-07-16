import {
  FaGithub,
  FaLinkedin,
  FaWhatsapp,
} from "react-icons/fa";

const socials = [
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/victor-castro-8a960b2aa",
    icon: FaLinkedin,
  },
  {
    name: "GitHub",
    href: "https://github.com/victorcas98",
    icon: FaGithub,
  },
  {
    name: "WhatsApp",
    href: "https://wa.me/5531993966037",
    icon: FaWhatsapp,
  },
];

export default function SocialLinks() {
  return (
    <section>
      <h2 className="mb-8 text-5xl text-primary">
        My socials
      </h2>

      <div className="flex gap-8">
        {socials.map(({ name, href, icon: Icon }) => (
          <a
            key={name}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-3 transition hover:scale-110"
          >
            <Icon size={56} />
            <span>{name}</span>
          </a>
        ))}
      </div>
    </section>
  );
}