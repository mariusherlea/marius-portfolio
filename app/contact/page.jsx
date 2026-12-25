
import Form from "@/components/Form";
import SkyScene from "@/components/SkyScene";
import { MailIcon } from "lucide-react";

export const metadata = {
  title: "Contact | Marius Herlea",
  description:
    "Get in touch with Marius Herlea for Full-Stack development, web applications, mobile applications, and freelance or full-time opportunities.",
  alternates: {
    canonical: "/contact",
  },
};

const Contact = () => {
  return (
    <section>
      <div className="container mx-auto">
        {/* Text & illustration */}
        <div className="grid xl:grid-cols-2 pt-12 xl:h-[480px] mb-6 xl:mb-24">
          <div className="flex flex-col justify-center">
            <div className="flex items-center gap-x-4 text-primary text-lg mb-4">
              <span className="w-[30px] h-[2px] bg-primary"></span>
              Say Hello 👋
            </div>

            <h1 className="h1 max-w-md mb-8">
              Have a Project in Mind?
            </h1>

            <p className="subtitle max-w-[500px]">
              Looking for a reliable Full-Stack Developer? Whether you have a
              new idea, need improvements to an existing application, or want
              to discuss a project, I&apos;d be happy to hear from you.
            </p>
          </div>

          {/* Dynamic sky */}
          <div className="hidden xl:flex w-full items-center justify-center">
            <SkyScene />
          </div>
        </div>

        {/* Contact information & form */}
        <div className="grid xl:grid-cols-2 gap-20 items-start mb-24 xl:mb-32">
          <div className="bg-secondary/20 rounded-2xl p-8 flex flex-col gap-y-8 h-fit border border-border mb-12 xl:mb-24 text-base xl:text-lg">
            <h2 className="text-2xl font-bold mb-4">
              Contact Information
            </h2>

            <div className="flex items-center gap-x-8">
              <MailIcon size={22} className="text-primary" />
              <a
                href="mailto:contact@mariusherlea.dev"
                className="hover:text-primary hover:underline transition-colors duration-200"
              >
                contact@mariusherlea.dev
              </a>
            </div>

            <div className="flex items-center gap-3 mt-4">
              <span className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></span>
              <span>
                Available for freelance and full-time opportunities
              </span>
            </div>
          </div>

          <div className="xl:pl-12">
            <div className="mb-6">
              <h3 className="text-2xl font-semibold mb-2">
                Send me a message
              </h3>

              <p className="text-muted-foreground">
                I&apos;ll get back to you within 24 hours.
              </p>
            </div>

            <Form />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
