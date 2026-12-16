import { jsPDF } from "jspdf";
import { rentalTerms } from "@/data/catalog";
import { formatRupiah, type PricedVehicle } from "@/lib/catalog";
import type { Terms } from "@/types/catalog";

const pageMargin = 12;
const cardColumns = 4;
const cardWidth = (210 - pageMargin * 2 - (cardColumns - 1) * 3) / cardColumns;
const cardHeight = 48;
const cardGap = 4;
const cardStartY = 52;

async function loadImageAsJpeg(url: string, width: number, height: number): Promise<string> {
  const image = new Image();
  image.src = url;
  await image.decode();

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");
  if (!context) {
    throw new Error("Unable to prepare an image for the price list PDF.");
  }

  context.fillStyle = "#ffffff";
  context.fillRect(0, 0, width, height);
  context.imageSmoothingQuality = "high";
  const scale = Math.min(width / image.naturalWidth, height / image.naturalHeight);
  const imageWidth = image.naturalWidth * scale;
  const imageHeight = image.naturalHeight * scale;
  context.drawImage(
    image,
    (width - imageWidth) / 2,
    (height - imageHeight) / 2,
    imageWidth,
    imageHeight,
  );

  return canvas.toDataURL("image/jpeg", 0.84);
}

export function createPriceListPdf(
  cityName: string,
  vehicles: readonly PricedVehicle[],
  photos: ReadonlyMap<string, string> = new Map(),
  logo?: string,
  terms: Terms | null = rentalTerms,
): jsPDF {
  const pdf = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  const right = pageWidth - pageMargin;
  const date = new Intl.DateTimeFormat("id-ID", { dateStyle: "long" }).format(new Date());

  const drawHeader = () => {
    pdf.setFillColor(14, 31, 57);
    pdf.rect(0, 0, pageWidth, 43, "F");
    pdf.setFillColor(221, 153, 20);
    pdf.rect(0, 43, pageWidth, 2, "F");

    if (logo) {
      pdf.addImage(logo, "JPEG", pageMargin, 9, 22, 22);
    }

    pdf.setTextColor(255, 255, 255);
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(9);
    pdf.text("PT. VICKY RENTCAR NUSANTARA", pageMargin + 28, 14);
    pdf.setFontSize(17);
    pdf.text("PRICE LIST ARMADA", pageMargin + 28, 24);
    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(10);
    pdf.text(cityName, pageMargin + 28, 34);

    pdf.setFillColor(221, 153, 20);
    pdf.roundedRect(right - 31, 10, 31, 9, 2, 2, "F");
    pdf.setTextColor(14, 31, 57);
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(8);
    pdf.text("FULL DAY", right - 15.5, 15.7, { align: "center" });
    pdf.setTextColor(215, 223, 233);
    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(7);
    pdf.text(date, right, 35, { align: "right" });
  };

  drawHeader();

  vehicles.forEach((vehicle, index) => {
    const pageIndex = Math.floor(index / 16);
    const indexOnPage = index % 16;
    if (pageIndex > pdf.getNumberOfPages() - 1) {
      pdf.addPage("a4", "portrait");
      drawHeader();
    }

    const column = indexOnPage % cardColumns;
    const row = Math.floor(indexOnPage / cardColumns);
    const x = pageMargin + column * (cardWidth + 3);
    const y = cardStartY + row * (cardHeight + cardGap);
    const imageX = x + 2;
    const imageY = y + 2;
    const imageWidth = cardWidth - 4;
    const imageHeight = 21;

    pdf.setFillColor(255, 255, 255);
    pdf.setDrawColor(225, 230, 236);
    pdf.roundedRect(x, y, cardWidth, cardHeight, 2, 2, "FD");
    pdf.setFillColor(241, 245, 249);
    pdf.roundedRect(imageX, imageY, imageWidth, imageHeight, 1.5, 1.5, "F");

    const photo = vehicle.image ? photos.get(vehicle.image) : undefined;
    if (photo) {
      pdf.addImage(photo, "JPEG", imageX, imageY, imageWidth, imageHeight);
    } else {
      pdf.setTextColor(133, 145, 158);
      pdf.setFont("helvetica", "bold");
      pdf.setFontSize(5.5);
      pdf.text("FOTO BELUM TERSEDIA", x + cardWidth / 2, imageY + 12, { align: "center" });
    }

    const nameLines = pdf.splitTextToSize(vehicle.name, cardWidth - 4);
    pdf.setTextColor(14, 31, 57);
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(7.5);
    pdf.text(nameLines.slice(0, 2), x + 2, y + 29);

    pdf.setTextColor(111, 124, 140);
    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(6);
    pdf.text(vehicle.category, x + 2, y + 37);

    pdf.setTextColor(14, 31, 57);
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(9);
    pdf.text(formatRupiah(vehicle.price), x + 2, y + 44);
  });

  if (terms) {
    pdf.addPage("a4", "portrait");
    drawHeader();

    pdf.setTextColor(14, 31, 57);
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(15);
    pdf.text("SYARAT & KETENTUAN BERLAKU", pageMargin, 59);

    const groups = [
      { title: "INCLUDE / SUDAH TERMASUK", items: terms.include },
      { title: "EXCLUDE / BELUM TERMASUK", items: terms.exclude },
      { title: "SYARAT & KETENTUAN SEWA", items: terms.rules },
    ];
    let termsY = 72;

    groups.forEach(({ title, items }) => {
      pdf.setFillColor(255, 247, 220);
      pdf.roundedRect(
        pageMargin,
        termsY,
        pageWidth - pageMargin * 2,
        10 + items.length * 8,
        2,
        2,
        "F",
      );
      pdf.setTextColor(14, 31, 57);
      pdf.setFont("helvetica", "bold");
      pdf.setFontSize(9);
      pdf.text(title, pageMargin + 5, termsY + 7);
      pdf.setFont("helvetica", "normal");
      pdf.setFontSize(9);
      items.forEach((item, index) => {
        pdf.setFillColor(221, 153, 20);
        pdf.circle(pageMargin + 6, termsY + 14 + index * 8, 0.8, "F");
        pdf.text(
          pdf.splitTextToSize(item, pageWidth - pageMargin * 2 - 16),
          pageMargin + 10,
          termsY + 15 + index * 8,
        );
      });
      termsY += 16 + items.length * 8;
    });

    pdf.setFillColor(14, 31, 57);
    pdf.roundedRect(pageMargin, termsY + 3, pageWidth - pageMargin * 2, 45, 2, 2, "F");
    pdf.setTextColor(221, 153, 20);
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(9);
    pdf.text("INFORMASI PEMESANAN", pageMargin + 5, termsY + 12);
    pdf.setTextColor(255, 255, 255);
    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(8);
    pdf.text("WhatsApp: 0852-8130-5215  |  0823-1776-4025", pageMargin + 5, termsY + 21);
    pdf.text("email@edelweisstourtravel.com", pageMargin + 5, termsY + 29);
    pdf.text("edelweisstour.official@gmail.com", pageMargin + 5, termsY + 37);
  }

  const pageCount = pdf.getNumberOfPages();
  for (let page = 1; page <= pageCount; page += 1) {
    pdf.setPage(page);
    pdf.setTextColor(133, 145, 158);
    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(7);
    pdf.text("PT. Vicky Rentcar Nusantara", pageMargin, pageHeight - 8);
    pdf.text(`${page} / ${pageCount}`, right, pageHeight - 8, { align: "right" });
  }

  return pdf;
}

export async function savePriceListPdf(
  citySlug: string,
  cityName: string,
  vehicles: readonly PricedVehicle[],
): Promise<void> {
  const imageUrls = [...new Set(vehicles.flatMap((vehicle) => vehicle.image ?? []))];
  const [logo, ...photoData] = await Promise.all([
    loadImageAsJpeg("/logoVRN.png", 300, 300),
    ...imageUrls.map((url) => loadImageAsJpeg(url, 600, 300)),
  ]);
  const photos = new Map(imageUrls.map((url, index) => [url, photoData[index]]));
  const filenameCity = citySlug
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  createPriceListPdf(cityName, vehicles, photos, logo).save(
    `price-list-${filenameCity || "armada"}.pdf`,
  );
}
