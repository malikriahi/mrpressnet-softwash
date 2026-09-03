import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {

try {

```
const data = await req.json();

const estimate = await prisma.estimate.findUnique({
  where: { id: data.estimateId }
});

if (!estimate) {
  return NextResponse.json(
    { error: "Estimation introuvable" },
    { status: 404 }
  );
}

if (estimate.status !== "draft") {
  return NextResponse.json(
    { error: "Décision déjà prise" },
    { status: 400 }
  );
}

await prisma.estimate.update({
  where: { id: data.estimateId },
  data: {
    status: "refusé"
  }
});

return NextResponse.json({ success: true });
```

} catch (error) {

```
console.error("REJECT ERROR:", error);

return NextResponse.json(
  { error: "Erreur reject estimate" },
  { status: 500 }
);
```

}

}
