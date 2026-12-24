export interface FormSubmitPayload {
  subject: string;
  formName: string;
  fields: Record<string, string>;
}

export interface FormSubmitResult {
  ok: boolean;
  mode: "web3forms" | "mailto";
  message: string;
}

const TARGET_EMAIL = "info@valoroushope.africa";

export async function submitVhayForm(
  payload: FormSubmitPayload
): Promise<FormSubmitResult> {
  const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

  if (accessKey && accessKey.trim().length > 0) {
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey.trim(),
          subject: payload.subject,
          from_name: `VHAY Website — ${payload.formName}`,
          ...payload.fields,
        }),
      });
      const data = (await res.json()) as { success?: boolean; message?: string };
      if (res.ok && data.success) {
        return {
          ok: true,
          mode: "web3forms",
          message:
            "Thank you! Your submission has been sent directly to VHAY (info@valoroushope.africa).",
        };
      }
    } catch {
      // Fall back cleanly to mailto if network or API call fails
    }
  }

  // Fallback when Web3Forms key is not yet configured: pre-fill email to official inbox
  const lines = Object.entries(payload.fields)
    .filter(([, val]) => val.trim().length > 0)
    .map(([k, val]) => `${k}: ${val}`);
  const body = encodeURIComponent(lines.join("\n"));
  const subject = encodeURIComponent(payload.subject);
  window.location.href = `mailto:${TARGET_EMAIL}?subject=${subject}&body=${body}`;

  return {
    ok: true,
    mode: "mailto",
    message: `Thank you! Your email app has been opened to send this directly to ${TARGET_EMAIL}.`,
  };
}
