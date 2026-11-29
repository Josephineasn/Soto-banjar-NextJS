import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import fs from "fs";
import path from "path";

export const dynamic = "force-dynamic";

const APPROVAL_FILE = path.join(process.cwd(), "review-approvals.json");

function saveApproval(
  id: string | number,
  data: { showOnWebsite?: boolean; adminReply?: string }
) {
  try {
    let current: Record<string, { showOnWebsite?: boolean; adminReply?: string }> = {};
    if (fs.existsSync(APPROVAL_FILE)) {
      current = JSON.parse(fs.readFileSync(APPROVAL_FILE, "utf-8")) as Record<
        string,
        { showOnWebsite?: boolean; adminReply?: string }
      >;
    }
    current[String(id)] = { ...current[String(id)], ...data };
    fs.writeFileSync(APPROVAL_FILE, JSON.stringify(current, null, 2), "utf-8");
  } catch (err) {
    console.error("Gagal menyimpan cache approval ke file lokal:", err);
  }
}

export async function PATCH(
  request: Request,
  context: { params: { id: string } | Promise<{ id: string }> }
) {
  try {
    const resolvedParams = await Promise.resolve(context.params);
    const rawId = resolvedParams.id;

    const body = (await request.json()) as {
      adminReply?: string;
      reply?: string;
      showOnWebsite?: boolean;
    };

    const replyVal = body.adminReply !== undefined ? body.adminReply : body.reply;
    const showVal =
      typeof body.showOnWebsite === "boolean" ? body.showOnWebsite : undefined;

    if (replyVal === undefined && showVal === undefined) {
      return NextResponse.json(
        { error: "Tidak ada data ulasan yang diperbarui." },
        { status: 400 }
      );
    }

    saveApproval(rawId, {
      ...(showVal !== undefined ? { showOnWebsite: showVal } : {}),
      ...(replyVal !== undefined ? { adminReply: replyVal } : {}),
    });

    const updated = await prisma.review.update({
      where: { id: rawId },
      data: {
        ...(replyVal !== undefined ? { reply: replyVal } : {}),
        ...(showVal !== undefined ? { showOnWebsite: showVal } : {}),
      },
    });

    return NextResponse.json(
      {
        ...updated,
        customerName: updated.name,
        adminReply: updated.reply || "",
        createdAt: updated.createdAt.toLocaleDateString("id-ID", {
          day: "numeric",
          month: "short",
          year: "numeric",
        }),
      },
      { status: 200 }
    );
  } catch (error: unknown) {
    const errMessage = error instanceof Error ? error.message : "Unknown error";
    console.error("PATCH /api/reviews/[id] error:", errMessage);
    return NextResponse.json(
      { error: `Gagal memperbarui ulasan: ${errMessage}` },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: Request,
  context: { params: { id: string } | Promise<{ id: string }> }
) {
  try {
    const resolvedParams = await Promise.resolve(context.params);
    const rawId = resolvedParams.id;

    saveApproval(rawId, { showOnWebsite: false });

    await prisma.review.delete({
      where: { id: rawId },
    });

    return NextResponse.json({ success: true, id: rawId }, { status: 200 });
  } catch (error: unknown) {
    const errMessage = error instanceof Error ? error.message : "Unknown error";
    console.error("DELETE /api/reviews/[id] error:", errMessage);
    return NextResponse.json(
      { error: `Gagal menghapus ulasan: ${errMessage}` },
      { status: 500 }
    );
  }
}