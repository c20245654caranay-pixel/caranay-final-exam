import nodemailer from "nodemailer";

const jsonResponse = (body, status) =>
	new Response(JSON.stringify(body), {
		status,
		headers: { "Content-Type": "application/json" },
	});

const clean = (value, limit) =>
	typeof value === "string" ? value.trim().slice(0, limit) : "";

export default {
	async fetch(request) {
		if (request.method !== "POST") {
			return jsonResponse({ error: "Method not allowed." }, 405);
		}

		const gmailUser = process.env.GMAIL_USER;
		const gmailAppPassword = process.env.GMAIL_APP_PASSWORD;
		const recipient = process.env.CONTACT_TO_EMAIL || gmailUser;

		if (!gmailUser || !gmailAppPassword || !recipient) {
			console.error("Gmail contact form environment variables are missing.");
			return jsonResponse(
				{ error: "Email delivery is not configured. Please try again later." },
				503,
			);
		}

		let payload;
		try {
			payload = await request.json();
		} catch {
			return jsonResponse({ error: "Invalid request body." }, 400);
		}

		const name = clean(payload.name, 100);
		const email = clean(payload.email, 254);
		const message = clean(payload.message, 5000);
		const website = clean(payload.website, 200);

		if (website) {
			return jsonResponse({ error: "Unable to send this inquiry." }, 400);
		}

		if (!name || !email || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
			return jsonResponse({ error: "Please provide a valid name, email, and message." }, 400);
		}

		const transporter = nodemailer.createTransport({
			service: "gmail",
			auth: {
				user: gmailUser,
				pass: gmailAppPassword,
			},
		});

		try {
			await transporter.sendMail({
				from: `"Bacolod Website" <${gmailUser}>`,
				to: recipient,
				replyTo: `"${name}" <${email}>`,
				subject: `New Bacolod inquiry from ${name}`,
				text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
			});
		} catch (error) {
			console.error("Failed to send contact inquiry.", error);
			return jsonResponse(
				{ error: "Your message could not be sent. Please try again later." },
				502,
			);
		}

		return jsonResponse({ message: "Your inquiry has been sent." }, 200);
	},
};
