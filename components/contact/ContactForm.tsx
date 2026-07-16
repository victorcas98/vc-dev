import Button from "@/components/ui/Button";

export default function ContactForm() {
  return (
    <section className="flex-1 max-w-2xl">
      <h2 className="mb-8 text-5xl text-primary">
        Message form
      </h2>

      <form className="rounded-xl bg-surface p-8 shadow-card">
        <div className="mb-6 flex flex-col">
          <label htmlFor="name" className="mb-2 text-2xl">
            Your Name
          </label>

          <input
            id="name"
            type="text"
            className="rounded-md border border-border bg-background px-4 py-3 outline-none focus:border-primary"
          />
        </div>

        <div className="mb-6 flex flex-col">
          <label htmlFor="email" className="mb-2 text-2xl">
            Your E-mail
          </label>

          <input
            id="email"
            type="email"
            className="rounded-md border border-border bg-background px-4 py-3 outline-none focus:border-primary"
          />
        </div>

        <div className="mb-6 flex flex-col">
          <label htmlFor="message" className="mb-2 text-2xl">
            Message
          </label>

          <textarea
            id="message"
            rows={10}
            className="resize-none rounded-md border border-border bg-background px-4 py-3 outline-none focus:border-primary"
          />
        </div>

        <div className="flex justify-end">
          <Button
            type="submit"
          >
            Send
          </Button>
        </div>
      </form>
    </section>
  );
}