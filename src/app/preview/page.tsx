import { renderTicketEmail } from "@/lib/emailTemplate";

export default function Preview() {
  const html = renderTicketEmail({
    recipientName: "John Doe",
    eventName: "Teres Live Concert",
    eventDate: "2025-12-31",
    location: "Nairobi, Kenya",
    seat: "A12",
    ticketType: "VIP",
    amount: 5000,
    quantity: 2,
    message: "See you there! Bring your friends.",
    senderName: "Teres",
    ticketId: "TERES-TEST123",
  });
  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      <h1 className="text-xl font-bold mb-4">Email Preview (exactly what the recipient receives)</h1>
      <iframe
        srcDoc={html}
        style={{ width: "100%", height: "800px", border: "1px solid #ccc", background: "#fff" }}
      />
    </div>
  );
}
