export async function POST(request) {
  try {
    const body = await request.json();
    const { name, company, email, phone, service, message } = body;

    // Validate required fields
    if (!name || !company || !email || !message) {
      return Response.json(
        { error: "Missing required fields" },
        { status: 400 },
      );
    }

    // Here you would typically:
    // 1. Send an email notification
    // 2. Store in a database
    // 3. Send to a CRM
    // For now, we'll just log it and return success

    console.log("Contact form submission:", {
      name,
      company,
      email,
      phone,
      service,
      message,
      timestamp: new Date().toISOString(),
    });

    return Response.json(
      { success: true, message: "Message received successfully" },
      { status: 200 },
    );
  } catch (error) {
    console.error("Contact form error:", error);
    return Response.json(
      { error: "Failed to process contact form" },
      { status: 500 },
    );
  }
}
