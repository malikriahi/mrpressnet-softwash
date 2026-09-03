import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
try {
const requests = await prisma.request.findMany({
include: { client: true },
orderBy: { createdAt: "desc" },
});

return NextResponse.json(requests);


} catch (error) {


console.error("GET REQUEST ERROR:", error);

return NextResponse.json(
  { error: "Erreur récupération requests" },
  { status: 500 }
);

}
}

export async function POST(request: Request) {
try {

const data = await request.json();

console.log("REQUEST DATA RECEIVED:", data);

let client = null;

if (data.email) {
  client = await prisma.client.findFirst({
    where: { email: data.email },
  });
}

if (!client) {
  client = await prisma.client.create({
    data: {
      name: data.name || "Client",
      phone: data.phone || "",
      email: data.email || null,
      address: data.address || "",
      postalCode: data.postalCode || "",
    },
  });

  console.log("CLIENT CREATED:", client);
}

const newRequest = await prisma.request.create({
  data: {
    clientId: client.id,
    description: data.message || "",
    surfaces: data.surfaces || [],
    status: "nouveau",
  },
});

console.log("REQUEST CREATED:", newRequest);

return NextResponse.json(newRequest);


} catch (error) {


console.error("POST REQUEST ERROR:", error);

return NextResponse.json(
  { error: "Erreur création request" },
  { status: 500 }
);


}
}

export async function PATCH(request: Request) {
try {

const data = await request.json();

await prisma.request.update({
  where: { id: data.id },
  data: { status: "traité" },
});

return NextResponse.json({ success: true });


} catch (error) {


console.error("PATCH REQUEST ERROR:", error);

return NextResponse.json(
  { error: "Erreur update request" },
  { status: 500 }
);


}
}
