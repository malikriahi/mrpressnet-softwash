import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
try {

```
const techniciens = await prisma.technicien.findMany({
  include: {
    jobs: {
      include: {
        client: true,
        estimate: true,
        invoice: true
      }
    }
  }
});

const jobs = await prisma.job.findMany({
  include: {
    client: true,
    estimate: true,
    technicien: true,
    invoice: true
  },
  orderBy: {
    createdAt: "desc"
  }
});

return NextResponse.json({
  techniciens,
  jobs
});
```

} catch (error) {
console.error("KANBAN DASHBOARD ERROR:", error);

```
return NextResponse.json(
  { error: "Erreur récupération planning kanban" },
  { status: 500 }
);
```

}
}
