import { Resend } from "resend";
import env from "../config/env.js";

const resend = new Resend(env.RESEND_API_KEY);

const sendEmail = async ({ to, subject, html, text }) => {
    console.log("Attempting to send email through Resend...");
    console.log("Recipient:", to);
    console.log("Sender:", "AceInterview AI <onboarding@resend.dev>");

    try {
        const { data, error } = await resend.emails.send({
            from: "AceInterview AI <onboarding@resend.dev>",
            to,
            subject,
            html,
            text,
        });

        console.log("Resend request completed.");
        console.log("Resend response:", {
            hasData: Boolean(data),
            errorName: error?.name,
            errorMessage: error?.message,
            statusCode: error?.statusCode,
        });

        if (error) {
            console.error("Email sending failed:", {
                name: error.name,
                message: error.message,
                statusCode: error.statusCode,
            });

            throw new Error("Unable to send email");
        }

        return data;
    } catch (error) {
        console.error("Email service exception:", {
            name: error.name,
            message: error.message,
            cause: error.cause?.message,
        });

        throw error;
    }
};

export default sendEmail;