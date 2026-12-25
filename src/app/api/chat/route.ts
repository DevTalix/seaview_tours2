import { NextResponse } from "next/server";
import { BRAND } from "@/config/brand";

type ChatMessage = { role: "user" | "assistant"; content: string };

export async function POST(req: Request) {
  try {
    const { messages } = (await req.json()) as { messages: ChatMessage[] };

    // If you add an OpenAI/Groq key later, call it here.
    // For now, provide smart rule-based replies so the bot works immediately.
    const last = messages[messages.length - 1]?.content.toLowerCase() ?? "";

    let reply =
      "Thanks for reaching out to Sea View Tours & Travel. For immediate help, WhatsApp us on 0701 157 839 or 0777 726 356.";

    if (last.includes("car") || last.includes("hire") || last.includes("rent")) {
      reply =
        "We hire Toyota Alphard, Noah, Prado, Landcruiser, and safari vans — both Self-Drive and With Driver. Check our Car Hire page for live USD/UGX rates, or WhatsApp 0701 157 839 for a quick quote.";
    } else if (last.includes("airport") || last.includes("entebbe")) {
      reply =
        "We offer 24/7 Entebbe Airport pick-ups and drop-offs to Kampala. Share your flight time and passenger count and we will confirm a vehicle immediately.";
    } else if (last.includes("safari") || last.includes("tour") || last.includes("bwindi")) {
      reply =
        "Our safari packages include Bwindi gorilla trekking, Murchison Falls, Queen Elizabeth, and custom multi-day tours with pop-up roof safari vans. Visit Tours & Travel to see itineraries.";
    } else if (last.includes("bridal") || last.includes("wedding")) {
      reply =
        "Our bridal luxury vehicles come exclusively with a professional chauffeur. Tell us your wedding date and convoy size for a tailored quote.";
    } else if (last.includes("price") || last.includes("cost") || last.includes("rate")) {
      reply =
        "Prices are shown in both USD and UGX on every vehicle card — you can switch currency at the top of the page. For custom trips, use our Tailor Your Trip quote builder.";
    }

    return NextResponse.json({
      reply: `${reply}\n\n📍 ${BRAND.address.building}, ${BRAND.address.street}\n📞 ${BRAND.phones[0].label} / ${BRAND.phones[1].label}`,
    });
  } catch {
    return NextResponse.json(
      { reply: "Please try again or WhatsApp us on 0701 157 839." },
      { status: 500 }
    );
  }
}