/**
 * What: content for the Contact page (hero copy, the message form, and the
 * identity card with contact channels).
 * Data from: hardcoded copy below, plus email/resume link from ./siteConfig.
 * Used by: src/pages/Contact.jsx (the only consumer of `contactPage`).
 */
import { contactInfo } from "./siteConfig";

export const contactPage = {
  heading: "Contact Me",
  intro:
    "Ask about a role, an internship or one of my projects. The form reaches me directly, so you do not need an email app.",

  // Message form. Sends to api/contact.js, which forwards it to Discord.
  form: {
    heading: "Send a message",
    fields: {
      name: { label: "Full name", placeholder: "Your name" },
      email: { label: "Email address", placeholder: "your_email@domain.com" },
      message: {
        label: "Message",
        placeholder: "What are you looking to build?",
      },
    },
    submitLabel: "Send message",
    submitLabelLoading: "Sending…",
    // {seconds}/{hours} tokens are replaced with the live countdown value.
    messages: {
      success: "Message sent.",
      cooldown:
        "Please wait {seconds}s before sending another message.",
      lockout:
        "Daily message limit reached. You can send again in {hours}h.",
      error:
        "Your message was not sent. Try again, or reach me on LinkedIn.",
    },
  },

  // Right-hand identity card: name/location/status, contact channels, and a
  // resume download button in the card's footer.
  card: {
    name: "Kedar Ghadyalji",
    location: "Mumbai, India",
    status: "Open to opportunities",
    channelsHeading: "Reach me directly",
    channels: [
      {
        type: "email",
        label: "Email",
        value: contactInfo.email,
      },
      {
        type: "github",
        label: "GitHub",
        value: "github.com/KedarGhadyalji",
        href: "https://github.com/KedarGhadyalji",
      },
      {
        type: "linkedin",
        label: "LinkedIn",
        value: "/in/kedar-ghadyalji",
        href: "https://www.linkedin.com/in/kedar-ghadyalji-98b7a6341",
      },
    ],
    resumeCta: { label: "Download resume", href: contactInfo.resumeUrl },
  },
};
