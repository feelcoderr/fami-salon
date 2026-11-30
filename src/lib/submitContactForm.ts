export interface ContactSubmission {
  name: string;
  phone: string;
  email: string;
  service: string;
  date: string;
  timeSlot: string;
  message: string;
  source: string;
}

/** Sends a contact/booking payload to `/api/contact` and returns `{ ok, error }`. */
export async function submitContactForm(
  payload: ContactSubmission
): Promise<{ ok: boolean; error?: string }> {
  try {
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = (await res.json().catch(() => ({}))) as { error?: string };

    if (!res.ok) {
      return {
        ok: false,
        error: data.error || "Something went wrong. Please try again or call +44 208 5181 688.",
      };
    }

    return { ok: true };
  } catch {
    return {
      ok: false,
      error: "Network error while sending your request. Please call +44 208 5181 688.",
    };
  }
}
