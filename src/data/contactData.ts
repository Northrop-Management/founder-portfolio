export const contactData = {
  accentColor: "#7188D2",
  illustrationLabel: "Animated concentric orbits around a central point",
  topStatements: {
    left: "New perspectives. Meaningful collaborations. Lasting value.",
    right: "START A CONVERSATION",
  },
  eyebrow: "OPEN TO POSSIBILITIES",
  heading: {
    before: "Let's",
    highlight: " talk.",
  },
  supportingWords: ["CONNECT.", "COLLABORATE."],
  formEyebrow: "CONTACT / 01",
  formTitle: "Send a message.",
  submitLabel: "Send message",
  sendingLabel: "Sending message",
  successMessage: "Thanks for reaching out. Your message has been sent.",
  unavailableMessage:
    "Message delivery isn't configured yet. Your message has not been sent.",
  errorMessage:
    "We couldn't send your message just now. Please try again later.",
  fields: [
    {
      id: "fullName",
      name: "name",
      label: "Full name",
      placeholder: "Your full name",
      type: "text",
      autoComplete: "name",
      minLength: 2,
      maxLength: 120,
    },
    {
      id: "email",
      name: "email",
      label: "Email address",
      placeholder: "Your email address",
      type: "email",
      autoComplete: "email",
      maxLength: 254,
    },
    {
      id: "subject",
      name: "subject",
      label: "Subject",
      placeholder: "What would you like to discuss?",
      type: "text",
      autoComplete: "off",
      minLength: 3,
      maxLength: 160,
    },
    {
      id: "message",
      name: "message",
      label: "Your message",
      placeholder: "Tell me what's on your mind...",
      type: "textarea",
      autoComplete: "off",
      minLength: 10,
      maxLength: 4000,
    },
  ],
} as const;

export const contactSubmissionEndpoint =
  process.env.NEXT_PUBLIC_CONTACT_ENDPOINT;
