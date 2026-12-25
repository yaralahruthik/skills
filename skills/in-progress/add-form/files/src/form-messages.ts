// What visitors read after they press send.
export const formMessages = {
  sent: {
    title: "Message sent",
    body: "Thanks. We'll reply by email.",
    showFallback: false,
  },
  invalid: {
    title: "Something is missing",
    body: "Check your name, email address and message, then send it again.",
    showFallback: false,
  },
  blocked: {
    title: "We couldn't check that you're human",
    body: "Reload the page and try again, or email us at ",
    showFallback: true,
  },
  failed: {
    title: "Your message didn't send",
    body: "The problem is on our side. Please email us at ",
    showFallback: true,
  },
};
