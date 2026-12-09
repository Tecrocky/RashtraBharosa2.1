// Resend Email Dispatch Utility for Rashtra Bharosa Group
// Emails are dispatched exclusively through the server-side proxy (/api/resend/emails)
// so private API keys are never exposed in client-side JavaScript bundles.

export interface EmailPayload {
  to: string | string[];
  subject: string;
  html: string;
  from?: string;
  reply_to?: string;
}

/**
 * Sends an email using the server-side Resend proxy endpoint
 */
export async function sendEmailViaResend({
  to,
  subject,
  html,
  from = "Rashtra Bharosa Group <noreply@rashtrabharosagroup.com>",
  reply_to = "info@rashtrabharosagroup.com",
}: EmailPayload): Promise<{ success: boolean; data?: any; error?: string }> {
  const recipients = Array.isArray(to) ? to : [to];

  const payload = {
    from,
    to: recipients,
    subject,
    html,
    reply_to,
  };

  try {
    const response = await fetch("/api/resend/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    const contentType = response.headers.get("content-type") || "";
    if (!contentType.includes("application/json")) {
      return {
        success: false,
        error: "Server email proxy (/api/resend/emails) returned a non-JSON response.",
      };
    }

    const data = await response.json();

    if (!response.ok) {
      console.warn("Resend API warning:", data);
      return { success: false, error: data?.message || data?.error || "Email dispatch failed" };
    }

    return { success: true, data };
  } catch (error: any) {
    console.error("Email proxy network error:", error);
    return { success: false, error: error?.message || "Network error" };
  }
}
