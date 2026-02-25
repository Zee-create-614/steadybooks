import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, businessType, transactionVolume } = body;

    if (!name || !email) {
      return NextResponse.json({ error: "Name and email are required" }, { status: 400 });
    }

    const signup = {
      name,
      email,
      businessType: businessType || "Not specified",
      transactionVolume: transactionVolume || "Not specified",
      timestamp: new Date().toISOString(),
      ip: request.headers.get("x-forwarded-for") || "unknown",
    };

    // Log to console (visible in Vercel logs)
    console.log("NEW SIGNUP:", JSON.stringify(signup));

    // Send email notification via Resend
    try {
      await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "Steadybooks Signups <onboarding@resend.dev>",
          to: ["mybotzee@gmail.com"],
          subject: `🎉 New Steadybooks Signup: ${name}`,
          html: `
            <h2>New Beta Signup!</h2>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Business Type:</strong> ${signup.businessType}</p>
            <p><strong>Monthly Transactions:</strong> ${signup.transactionVolume}</p>
            <p><strong>Time:</strong> ${signup.timestamp}</p>
          `,
        }),
      });
    } catch (emailErr) {
      console.error("Email notification failed:", emailErr);
    }

    return NextResponse.json({ success: true, message: "Welcome to the beta!" });
  } catch {
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}
