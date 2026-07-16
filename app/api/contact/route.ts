import { NextResponse } from "next/server";
import { resend } from "@/lib/resend";
import { contactSchema } from "@/lib/validation/contact";

export async function POST(request: Request) {
    try {
        const body = await request.json();

        const result = contactSchema.safeParse(body);

        if (!result.success) {
            return NextResponse.json(
                { success: false },
                { status: 400 }
            );
        }

        await resend.emails.send({
            from: "VC Dev Message from: <onboarding@resend.dev>",
            to: process.env.CONTACT_EMAIL!,
            subject: `New message from ${result.data.name}`,

            replyTo: result.data.email,

            text: `
            Name: ${result.data.name}

            Email: ${result.data.email}

            Message:

            ${result.data.message}
            `,
        });

        return NextResponse.json({
            success: true,
        });

    } catch (error) {
        console.error(error);

        return NextResponse.json(
            {
                success: false,
            },
            {
                status: 500,
            }
        );
    }
}