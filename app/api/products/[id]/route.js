import { getDb } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function DELETE(request, { params }) {
  // In Next.js 15+ params is a Promise.
  const { id } = await params;

  // Digits only, not starting with 0: rejects "abc", "-1", "1.5" and "0".
  if (!/^[1-9]\d*$/.test(id)) {
    return Response.json({ error: "Invalid product id" }, { status: 400 });
  }

  try {
    const deleted = getDb()
      .prepare("DELETE FROM products WHERE id = ? RETURNING id")
      .get(Number(id));
    if (!deleted) {
      return Response.json({ error: "Product not found" }, { status: 404 });
    }
    return Response.json(deleted);
  } catch (error) {
    console.error(`DELETE /api/products/${id} failed:`, error);
    return Response.json({ error: "Failed to delete product" }, { status: 500 });
  }
}
