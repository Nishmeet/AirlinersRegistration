const sgMail = require("@sendgrid/mail");

const buildMessage = (data) => {
    const {
        full_name,
        email,
        phone,
        city,
        province,
        industry_id,
        experience,
        specialties,
        reason,
    } = data;

    const subject = `New Agent Application: ${full_name || "Unknown"} - ${city || "Unknown"
        }`;

    const lines = [
        `Full Name: ${full_name || "-"}`,
        `Email: ${email || "-"}`,
        `Phone: ${phone || "-"}`,
        `City: ${city || "-"}`,
        `Province: ${province || "-"}`,
        `Industry ID: ${industry_id || "-"}`,
        `Specialties: ${specialties || "-"}`,
        `Experience: ${experience || "-"}`,
        `Reason for Joining: ${reason || "-"}`,
    ];

    const html = lines
        .map((line) => `<p style="margin:0 0 8px;">${line}</p>`)
        .join("");

    return { subject, text: lines.join("\n"), html };
};

exports.handler = async (event) => {
    if (event.httpMethod !== "POST") {
        return {
            statusCode: 405,
            headers: { Allow: "POST" },
            body: JSON.stringify({ error: "Method not allowed" }),
        };
    }

    const apiKey = process.env.SENDGRID_API_KEY;
    const fromEmail = process.env.SENDGRID_FROM;

    if (!apiKey || !fromEmail) {
        return {
            statusCode: 500,
            body: JSON.stringify({
                error:
                    "Missing SendGrid configuration. Please set SENDGRID_API_KEY and SENDGRID_FROM.",
            }),
        };
    }

    let payload;
    try {
        payload = JSON.parse(event.body || "{}");
    } catch (error) {
        return {
            statusCode: 400,
            body: JSON.stringify({ error: "Invalid JSON payload." }),
        };
    }

    sgMail.setApiKey(apiKey);
    const { subject, text, html } = buildMessage(payload);

    try {
        await sgMail.send({
            to: "marketing@airliners.ca",
            from: fromEmail,
            replyTo: payload.email || undefined,
            subject,
            text,
            html,
        });

        return {
            statusCode: 200,
            body: JSON.stringify({ success: true }),
        };
    } catch (error) {
        const message =
            error?.response?.body?.errors?.[0]?.message ||
            error?.message ||
            "SendGrid error";

        return {
            statusCode: 500,
            body: JSON.stringify({ error: message }),
        };
    }
};
