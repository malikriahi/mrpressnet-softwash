export const runtime = "nodejs";

import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import puppeteer from "puppeteer";
import fs from "fs";
import path from "path";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const id = Number(searchParams.get("id"));

    if (!id) {
      return NextResponse.json({ error: "ID manquant" }, { status: 400 });
    }

    const devis = await prisma.devis.findUnique({
      where: { id },
    });

    if (!devis) {
      return NextResponse.json({ error: "Introuvable" }, { status: 404 });
    }

    // 🔥 Charger SVG brut
    const logoPath = path.join(process.cwd(), "public/branding/logo.svg");
    const logoSvg = fs.readFileSync(logoPath, "utf8");

    const html = `
    <html>
      <head>
        <style>
          body {
            font-family: Arial, sans-serif;
            padding: 40px;
            color: #1e293b;
          }

          .header {
            display: flex;
            justify-content: space-between;
            align-items: center;
          }

          .logo {
            width: 180px;
          }

          .quote-box {
            text-align: right;
          }

          h2 {
            margin-bottom: 5px;
          }

          .section {
            margin-top: 25px;
          }

          .divider {
            margin: 25px 0;
            border-top: 1px solid #e2e8f0;
          }

          .total-box {
            margin-top: 20px;
            padding: 15px;
            background: #0f172a;
            color: white;
            font-size: 20px;
            font-weight: bold;
            text-align: right;
          }

          ul {
            margin-top: 10px;
          }

          .footer {
            margin-top: 40px;
            font-size: 12px;
            color: #475569;
          }

          .signature {
            margin-top: 60px;
          }

          .signature-line {
            margin-top: 40px;
            border-top: 1px solid #000;
            width: 250px;
          }
        </style>
      </head>

      <body>

        <div class="header">
          <div class="logo">
            ${logoSvg}
          </div>

          <div class="quote-box">
            <h2>DEVIS</h2>
            <p><strong># ${devis.quoteNumber}</strong></p>
            <p>${new Date(devis.createdAt).toLocaleDateString()}</p>
          </div>
        </div>

        <div class="divider"></div>

        <div class="section">
          <h3>Client</h3>
          <p>${devis.name}</p>
          <p>${devis.address}</p>
          <p>${devis.postalCode}</p>
        </div>

        <div class="section">
          <h3>Services</h3>
          <ul>
            ${devis.surfaces.map(s => `<li>${s}</li>`).join("")}
          </ul>
        </div>

        <div class="divider"></div>

        <div class="section">
          <p>Sous-total : ${devis.subtotal?.toFixed(2) || "0.00"} $</p>
          <p>TPS (5%) : ${devis.tps?.toFixed(2) || "0.00"} $</p>
          <p>TVQ (9.975%) : ${devis.tvq?.toFixed(2) || "0.00"} $</p>
        </div>

        <div class="total-box">
          TOTAL : ${devis.total?.toFixed(2) || "0.00"} $
        </div>

        <div class="footer">
          <p>• Le client doit mettre à disposition de l'eau courante.</p>
          <p>• La société n'est pas responsable des dommages intérieurs.</p>
          <p>• Validité du devis : 30 jours.</p>
        </div>

        <div class="signature">
          <p>Signature du client :</p>
          <div class="signature-line"></div>
        </div>

      </body>
    </html>
    `;

    const browser = await puppeteer.launch({
      headless: "new",
      args: ["--no-sandbox", "--disable-setuid-sandbox"],
    });

    const page = await browser.newPage();
    await page.setContent(html, { waitUntil: "networkidle0" });

    const pdf = await page.pdf({
      format: "A4",
      printBackground: true,
    });

    await browser.close();

    return new NextResponse(pdf, {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `inline; filename=devis-${devis.quoteNumber}.pdf`,
      },
    });

  } catch (error) {
    console.error("PDF ERROR:", error);
    return NextResponse.json(
      { error: "Erreur génération PDF" },
      { status: 500 }
    );
  }
}
