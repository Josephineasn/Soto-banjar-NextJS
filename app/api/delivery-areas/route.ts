import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const areas = await prisma.deliveryArea.findMany({
      orderBy: { id: "asc" },
    });
    return NextResponse.json(areas, { status: 200 });
  } catch (error: unknown) {
    const errMessage = error instanceof Error ? error.message : "Unknown error";
    console.error("GET /api/delivery-areas error:", errMessage);
    return NextResponse.json(
      { error: `Gagal mengambil data wilayah: ${errMessage}` },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      name?: string;
      city?: string;
      price?: number | string;
      fee?: number | string;
      cost?: number | string;
      isActive?: boolean;
    };

    const cityName = String(body.name ?? body.city ?? "").trim();
    const rawPrice = body.price ?? body.fee ?? body.cost;
    const priceVal = Number(rawPrice);

    if (
      !cityName ||
      rawPrice === undefined ||
      rawPrice === "" ||
      Number.isNaN(priceVal) ||
      priceVal < 0
    ) {
      return NextResponse.json(
        { error: "Nama wilayah dan tarif ongkir wajib diisi dengan valid!" },
        { status: 400 }
      );
    }

    const payloadData = {
      name: cityName,
      price: Math.round(priceVal),
      isActive: typeof body.isActive === "boolean" ? body.isActive : true,
    };

    try {
      const newArea = await prisma.deliveryArea.create({
        data: payloadData,
      });
      return NextResponse.json(newArea, { status: 201 });
    } catch (createErr: unknown) {
      const code = (createErr as { code?: string })?.code;
      if (code === "P2002") {
        await prisma.$executeRawUnsafe(`
          SELECT setval(
            pg_get_serial_sequence('"DeliveryArea"', 'id'),
            COALESCE((SELECT MAX(id) FROM "DeliveryArea"), 1),
            true
          );
        `);

        const retriedArea = await prisma.deliveryArea.create({
          data: payloadData,
        });
        return NextResponse.json(retriedArea, { status: 201 });
      }
      throw createErr;
    }
  } catch (error: unknown) {
    const errMessage = error instanceof Error ? error.message : "Unknown error";
    console.error("POST /api/delivery-areas error:", errMessage);
    return NextResponse.json(
      { error: `Gagal menyimpan ke database: ${errMessage}` },
      { status: 500 }
    );
  }
}