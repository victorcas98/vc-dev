import Button from "@/components/ui/Button";

export default function FloatingButton() {
  return (
    <div className="fixed bottom-6 right-6 z-50">
      <a href="/Victor-Castro-Resume.pdf" download="Victor-Castro-Resume.pdf">
        <Button>Download my Resume 🤓</Button>
      </a>
    </div>
  );
}