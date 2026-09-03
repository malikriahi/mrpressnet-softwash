import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import fs from "fs";
import path from "path";
import sharp from "sharp";

export async function GET(
req: Request,
context: { params: Promise<{ id: string }> }
){

try{

const { id } = await context.params;
const invoiceId = Number(id);

const invoice = await prisma.invoice.findUnique({

  where:{ id: invoiceId },

  include:{
    client:true,
    job:{
      include:{
        estimate:{
          include:{
            items:true
          }
        }
      }
    }

  }

});

if(!invoice){
  return NextResponse.json(
    { error:"Invoice introuvable" },
    { status:404 }
  );
}

const pdfDoc = await PDFDocument.create();
const page = pdfDoc.addPage([600,800]);

const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
const bold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

let y = 750;

// LOGO
const logoPath = path.join(process.cwd(),"public/branding/logo.svg");

if(fs.existsSync(logoPath)){

  const svgBuffer = fs.readFileSync(logoPath);

  const pngBuffer = await sharp(svgBuffer)
    .png()
    .toBuffer();

  const logoImage = await pdfDoc.embedPng(pngBuffer);

  page.drawImage(logoImage,{
    x:50,
    y:650,
    width:120,
    height:120
  });

}

// ENTETE
page.drawText("MR.NET-PRESS",{
  x:400,
  y:740,
  size:20,
  font:bold
});

page.drawText("Exterior Cleaning Services",{
  x:400,
  y:720,
  size:10,
  font
});

page.drawText("Laval, QC",{
  x:400,
  y:705,
  size:10,
  font
});

y = 620;

// INFO FACTURE
page.drawText("Invoice #: " + invoice.invoiceNumber,{
  x:50,
  y,
  size:12,
  font
});

y -= 20;

page.drawText("Client: " + invoice.client.name,{
  x:50,
  y,
  size:12,
  font
});

y -= 20;

page.drawText("Email: " + invoice.client.email,{
  x:50,
  y,
  size:12,
  font
});

y -= 30;

page.drawLine({
  start:{ x:50, y },
  end:{ x:550, y },
  thickness:1
});

y -= 25;

// HEADER TABLEAU
page.drawRectangle({
  x:50,
  y:y - 5,
  width:500,
  height:20,
  color: rgb(0,0.7,1)
});

page.drawText("Description",{ x:60, y, size:12, font:bold });
page.drawText("Surface",{ x:300, y, size:12, font:bold });
page.drawText("Prix",{ x:380, y, size:12, font:bold });
page.drawText("Total",{ x:470, y, size:12, font:bold });

y -= 25;

// ITEMS (depuis estimate lié au job)
const items = invoice.job?.estimate?.items || [];

items.forEach(item=>{

  const qty = Number(item.quantity || 0);
  const price = Number(item.unitPrice || 0);
  const total = Number(item.total || 0);

  page.drawText(item.description || "",{ x:60, y, size:11, font });
  page.drawText(String(qty),{ x:300, y, size:11, font });
  page.drawText("$" + price.toFixed(2),{ x:380, y, size:11, font });
  page.drawText("$" + total.toFixed(2),{ x:470, y, size:11, font });

  page.drawLine({
    start:{ x:50, y:y - 5 },
    end:{ x:550, y:y - 5 },
    thickness:0.5
  });

  y -= 20;

});

y -= 40;

const subtotal = Number(invoice.subtotal || 0);
const tps = Number(invoice.tps || 0);
const tvq = Number(invoice.tvq || 0);
const total = Number(invoice.total || 0);

page.drawText("Subtotal",{ x:350, y, size:12, font });
page.drawText("$" + subtotal.toFixed(2),{ x:480, y, size:12, font });

y -= 20;

page.drawText("TPS",{ x:350, y, size:12, font });
page.drawText("$" + tps.toFixed(2),{ x:480, y, size:12, font });

y -= 20;

page.drawText("TVQ",{ x:350, y, size:12, font });
page.drawText("$" + tvq.toFixed(2),{ x:480, y, size:12, font });

y -= 20;

page.drawText("TOTAL",{ x:350, y, size:14, font:bold });
page.drawText("$" + total.toFixed(2),{ x:480, y, size:14, font:bold });

// FOOTER
page.drawText(
  "Merci de votre confiance - MR.NET-PRESS",
  {
    x:180,
    y:40,
    size:10,
    font
  }
);

const pdfBytes = await pdfDoc.save();

return new NextResponse(pdfBytes,{
  headers:{
    "Content-Type":"application/pdf",
    "Content-Disposition":"inline; filename=invoice.pdf"
  }
});

}catch(error){

console.error("PDF INVOICE ERROR:",error);

return NextResponse.json(
  { error:"Erreur génération PDF" },
  { status:500 }
);

}

}
