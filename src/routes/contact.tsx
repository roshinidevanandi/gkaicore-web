import { createFileRoute } from "@tanstack/react-router";
import { Mail, Phone, MapPin } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — GK AI Core" },
      {
        name: "description",
        content:
          "Get in touch with GK AI Core for data engineering and AI consulting.",
      },
    ],
  }),
  component: Contact,
});

function Contact() {
  const [sent, setSent] = useState(false);
  const [form,setForm]=useState({
    name:"",
    email:"",
    company:"",
    message:""
  })
  const handleChange = (
  e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
) => {

  const { name, value } = e.target

  setForm((prev) => ({
    ...prev,
    [name]: value
  }))

}

  return (
    <div>
      {/* HERO */}
     <section className="relative border-b border-border/60 overflow-hidden">

          {/* VIDEO BACKGROUND */}
          <video
            className="absolute top-0 left-0 w-full h-full object-cover"
            autoPlay
            muted
            loop
            playsInline
          >
            <source src="/videos/inner-banner-bg.mp4" type="video/mp4" />
          </video>

          {/* DARK OVERLAY (for readability) */}
          <div className="absolute inset-0 bg-black/60"></div>

          {/* CONTENT */}
          <div className="relative z-10 mx-auto max-w-5xl px-6 py-20 text-center">

            <h1 className="text-4xl font-bold md:text-5xl text-cyan-400">
              Contact<span className="text-white drop-shadow-lg">Us</span>
            </h1>

          </div>
        </section>


      {/* CONTACT SECTION */}
      <section className="mx-auto grid max-w-7xl gap-10 px-6 py-20 lg:grid-cols-3">
       {/* LEFT INFO */}
<div className="space-y-5 lg:col-span-1">
  {[
    {
      Icon: Mail,
      label: "Email",
      value: (
        <a
          href="mailto:hello@gkaicore.in"
          className="hover:underline text-primary"
        >
          hello@gkaicore.in
        </a>
      ),
    },
    {
      Icon: Phone,
      label: "Phone",
      value: (
        <a
          href="tel:+919876543210"
          className="hover:underline text-primary"
        >
          +91 98765 43210
        </a>
      ),
    },
    {
      Icon: MapPin,
      label: "Office",
      value: "Vijayawada, Andhra Pradesh, India",
    },
  ].map(({ Icon, label, value }) => (
    <div
      key={label}
      className="
        group
        flex
        items-start
        gap-4
        rounded-2xl
        border
        border-border/50
        bg-card/40
        p-5
        backdrop-blur-md
        transition-all
        duration-300
        hover:-translate-y-1
        hover:border-primary/40
        hover:shadow-[0_0_30px_rgba(0,212,255,0.12)]
      "
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[image:var(--gradient-accent)] text-primary-foreground shadow-[var(--shadow-glow)]">
        <Icon className="h-5 w-5" />
      </div>

      <div>
        <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
          {label}
        </p>

        <p className="mt-2 text-sm font-medium text-foreground">
          {value}
        </p>
      </div>
    </div>
  ))}
</div>

        {/* FORM */}
        <form
          className="
            rounded-3xl
            border
            border-border/50
            bg-card/40
            p-8
            backdrop-blur-md
            lg:col-span-2
          "
          onSubmit={async(e) => {
            e.preventDefault();
            try{
              const response=await fetch("http://localhost:3000/contact",{
                method:"POST",
                headers:{
                  "Content-Type":"application/json"
                },
                body:JSON.stringify(form)
              })
              const data=await response.json()
              alert(data.message)
              setSent(true)
            }catch(error){
              console.log(error)
              alert("Something Went Wrong")
            }
          }}
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <input
              required
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Your Name"
              className="
                rounded-xl
                border
                border-input
                bg-background/60
                px-4
                py-3.5
                text-sm
                outline-none
                transition-all
                focus:border-primary/60
                focus:ring-2
                focus:ring-primary/20
              "
            />

            <input
              required
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Your Email"
              className="
                rounded-xl
                border
                border-input
                bg-background/60
                px-4
                py-3.5
                text-sm
                outline-none
                transition-all
                focus:border-primary/60
                focus:ring-2
                focus:ring-primary/20
              "
            />
          </div>

          <input
            name="company"
            value={form.company}
            onChange={handleChange}
            placeholder="Company Name"
            className="
              mt-5
              w-full
              rounded-xl
              border
              border-input
              bg-background/60
              px-4
              py-3.5
              text-sm
              outline-none
              transition-all
              focus:border-primary/60
              focus:ring-2
              focus:ring-primary/20
            "
          />

          <textarea
            required
            rows={6}
            name="message"
            value={form.message}
            onChange={handleChange}
            placeholder="Tell us about your project..."
            className="
              mt-5
              w-full
              rounded-xl
              border
              border-input
              bg-background/60
              px-4
              py-3.5
              text-sm
              outline-none
              transition-all
              focus:border-primary/60
              focus:ring-2
              focus:ring-primary/20
            "
          />

          <button
            type="submit"
            className="
              mt-6
              cursor-pointer
              inline-flex
              items-center
              justify-center
              rounded-full
              bg-[image:var(--gradient-accent)]
              px-7
              py-3.5
              text-sm
              font-semibold
              text-primary-foreground
              shadow-[var(--shadow-glow)]
              transition-transform
              hover:scale-[1.03]
            "
          >
            {sent ? "Thanks — We'll be in touch" : "Send Message"}
          </button>
        </form>
      </section>
    </div>
  );
}