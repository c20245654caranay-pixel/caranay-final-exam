const jsonResponse = (body, status) =>
	new Response(JSON.stringify(body), {
		status,
		headers: { "Content-Type": "application/json" },
	});

const clean = (value, limit) =>
	typeof value === "string" ? value.trim().slice(0, limit) : "";

export async function POST(request) {
	const apiKey = process.env.RESEND_API_KEY;
	const recipient = process.env.CONTACT_TO_EMAIL;
	const from = process.env.RESEND_FROM_EMAIL || "Bacolod Website <onboarding@resend.dev>";

	if (!apiKey || !recipient) {
		console.error("Resend contact form environment variables are missing.");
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

	try {
		const response = await fetch("https://api.resend.com/emails", {
			method: "POST",
			headers: {
				Authorization: `Bearer ${apiKey}`,
				"Content-Type": "application/json",
			},
			body: JSON.stringify({
				from,
				to: [recipient],
				reply_to: email,
				subject: `New Bacolod inquiry from ${name}`,
				text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
			}),
		});

		if (!response.ok) {
			const details = await response.text();
			console.error("Resend rejected the contact inquiry.", response.status, details);

			if (response.status === 429) {
				return jsonResponse(
					{
						error:
							"Email service quota reached. Please try again in 24 hours or contact the site administrator.",
					},
					429,
				);
			}

			return jsonResponse(
				{ error: "Your message could not be sent. Please try again later." },
				502,
			);
		}
	} catch (error) {
		console.error("Failed to send contact inquiry.", error);
		return jsonResponse(
			{ error: "Your message could not be sent. Please try again later." },
			502,
		);
	}

	return jsonResponse({ message: "Your inquiry has been sent." }, 200);
}
