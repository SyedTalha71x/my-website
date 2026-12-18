import { useState } from "react";
import { ArrowUpRight, Loader2, Send } from "lucide-react";
import { useToast } from "../hooks/use-toast";
import SectionHeading from "./SectionHeading";
import Magnetic from "./fx/Magnetic";
import Reveal from "./fx/Reveal";
import { contactLinks, profile } from "../data/portfolio";

const BASE_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:5000";

type FieldProps = {
  id: "name" | "email" | "message";
  label: string;
  type?: string;
  value: string;
  disabled: boolean;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  multiline?: boolean;
};

/** Input with a floating label and an animated focus underline. */
const Field = ({ id, label, type = "text", value, disabled, onChange, multiline }: FieldProps) => {
  const base =
    "peer block w-full resize-none rounded-xl border border-white/[0.08] bg-white/[0.02] px-4 pb-3 pt-6 text-[0.95rem] text-foreground outline-none transition-[border-color,background-color,box-shadow] duration-300 placeholder:text-transparent hover:border-white/15 focus:border-primary/60 focus:bg-primary/[0.03] focus:shadow-[0_0_0_4px_rgba(45,212,191,0.08)] disabled:cursor-not-allowed disabled:opacity-50";
  return (
    <div className="relative" data-cursor="text">
      {multiline ? (
        <textarea id={id} name={id} rows={5} placeholder={label} value={value} onChange={onChange} required disabled={disabled} className={base} />
      ) : (
        <input id={id} name={id} type={type} placeholder={label} value={value} onChange={onChange} required disabled={disabled} className={base} autoComplete={id === "message" ? "off" : id} />
      )}
      <label
        htmlFor={id}
        className="pointer-events-none absolute left-4 top-2 text-xs text-muted-foreground transition-all duration-300 peer-placeholder-shown:top-4 peer-placeholder-shown:text-[0.95rem] peer-focus:top-2 peer-focus:text-xs peer-focus:text-primary"
      >
        {label}
      </label>
    </div>
  );
};

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch(`${BASE_URL}/send-email`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.success) {
        toast({
          title: "Message sent",
          description: "Your message has been sent successfully. I'll get back to you soon!",
          duration: 5000,
          variant: "default",
          className: "border-primary/30 bg-card text-foreground",
        });
        setFormData({ name: "", email: "", message: "" });
      } else {
        toast({
          title: "Message not sent",
          description: data.message || "Something went wrong. Please try again.",
          duration: 5000,
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error("Error sending email:", error);
      toast({
        title: "Message not sent",
        description: "Failed to connect to server. Please check your connection.",
        duration: 5000,
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container-x">
        <SectionHeading path="~/contact" title="Let's connect">
          Have an opportunity or want to discuss DevOps? Drop me a message.
        </SectionHeading>

        <Reveal delay={0.1} className="mt-10 lg:mt-14">
          <a
            href={`mailto:${profile.email}`}
            className="group inline-flex max-w-full items-center gap-3 text-[clamp(1.15rem,5.2vw,4.25rem)] font-bold leading-none tracking-[-0.035em] text-foreground stretch-wide"
          >
            <span className="link-underline break-all pb-2 transition-colors duration-500 group-hover:text-primary">
              {profile.email}
            </span>
            <ArrowUpRight className="h-[0.8em] w-[0.8em] shrink-0 text-primary transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1" />
          </a>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-10 lg:mt-20 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <form onSubmit={handleSubmit} className="glass space-y-4 rounded-[1.5rem] p-5 sm:p-8">
              <div className="grid gap-4 sm:grid-cols-2">
                <Field id="name" label="Your Name" value={formData.name} onChange={handleChange} disabled={isSubmitting} />
                <Field id="email" label="Your Email" type="email" value={formData.email} onChange={handleChange} disabled={isSubmitting} />
              </div>
              <Field id="message" label="Your Message" value={formData.message} onChange={handleChange} disabled={isSubmitting} multiline />
              <div className="flex justify-end pt-2">
                <Magnetic strength={0.2} className="w-full sm:w-auto">
                  <button type="submit" disabled={isSubmitting} className="btn btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto">
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                        <Send className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-0.5" />
                      </>
                    )}
                  </button>
                </Magnetic>
              </div>
            </form>
          </Reveal>

          <ul className="flex flex-col lg:col-span-5">
            {contactLinks.map((link, i) => (
              <Reveal as="li" key={link.label} delay={0.08 * i}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 border-b border-white/[0.07] py-5 first:pt-0 lg:first:pt-5"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-white/[0.08] text-primary transition-colors duration-500 group-hover:border-primary/50 group-hover:bg-primary group-hover:text-primary-foreground">
                    <link.icon className="h-4 w-4" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs text-muted-foreground">{link.label}</span>
                    <span className="block truncate font-medium text-foreground transition-colors duration-500 group-hover:text-primary">
                      {link.value}
                    </span>
                  </span>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-muted-foreground transition-all duration-500 group-hover:rotate-45 group-hover:text-primary" />
                </a>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Contact;
