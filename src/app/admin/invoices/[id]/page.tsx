import { prisma } from "@/lib/prisma";

export default async function InvoicePage({
params,
}: {
params: Promise<{ id: string }>;
}) {

const { id } = await params;

const invoice = await prisma.invoice.findUnique({
where: {
id: Number(id),
},
include: {
client: true,
job: {
include: {
estimate: true,
},
},
},
});

if (!invoice) {
return <div className="p-10">Facture introuvable</div>;
}

return ( <div className="max-w-4xl mx-auto p-10 bg-white shadow">


  <div className="flex justify-between items-center mb-10">
    <img src="/branding/logo.png" className="h-16" />

    <div className="text-right">
      <h1 className="text-3xl font-bold">Facture</h1>
      <p>#{invoice.invoiceNumber}</p>
    </div>
  </div>

  <div className="mb-10">
    <h2 className="font-semibold">Client</h2>
    <p>{invoice.client.name}</p>
    <p>{invoice.client.email}</p>
    <p>{invoice.client.phone}</p>
  </div>

  <table className="w-full border mb-10">
    <thead>
      <tr className="bg-gray-100">
        <th className="p-2 text-left">Service</th>
        <th className="p-2 text-right">Montant</th>
      </tr>
    </thead>

    <tbody>
      <tr>
        <td className="p-2">Service nettoyage</td>
        <td className="p-2 text-right">
          ${invoice.subtotal.toFixed(2)}
        </td>
      </tr>
    </tbody>
  </table>

  <div className="flex justify-end">
    <div className="w-64">

      <div className="flex justify-between">
        <span>Sous-total</span>
        <span>${invoice.subtotal.toFixed(2)}</span>
      </div>

      <div className="flex justify-between">
        <span>TPS</span>
        <span>${invoice.tps.toFixed(2)}</span>
      </div>

      <div className="flex justify-between">
        <span>TVQ</span>
        <span>${invoice.tvq.toFixed(2)}</span>
      </div>

      <div className="flex justify-between font-bold text-lg border-t mt-2 pt-2">
        <span>Total</span>
        <span>${invoice.total.toFixed(2)}</span>
      </div>

    </div>
  </div>

</div>

);
}
