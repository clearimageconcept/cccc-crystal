import { createFileRoute } from "@tanstack/react-router";
import { Resend } from "resend";

export const Route = createFileRoute("/api/public/send-test-email")({
  server: {
    handlers: {
      GET: async () => {
        const apiKey = process.env.RESEND_API_KEY;
        if (!apiKey) {
          return Response.json({ ok: false, error: "RESEND_API_KEY not configured" }, { status: 500 });
        }
        const resend = new Resend(apiKey);
        const { data, error } = await resend.emails.send({
          from: "onboarding@resend.dev",
          to: "clearimageconcept@gmail.com",
          subject: "Hello World",
          html: "<p>Congrats on sending your first email!</p>",
        });
        if (error) {
          return Response.json({ ok: false, error }, { status: 500 });
        }
        return Response.json({ ok: true, data });
      },
    },
  },
});
