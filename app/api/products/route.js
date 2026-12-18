import { getDb } from "@/lib/db";
import { validateProduct } from "@/lib/validateProduct";

// Run on every request; never serve a list that was cached at build time.
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const products = getDb()
      .prepare(
        "SELECT id, name, category, price, created_at FROM products ORDER BY created_at DESC, id DESC"
      )
      .all();
    return Response.json(products);
  } catch (error) {
    // Log the details on the server, send only a generic message to the client.
    console.error("GET /api/products failed:", error);
    return Response.json({ error: "Failed to load products" }, { status: 500 });
  }
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Request body must be valid JSON" }, { status: 400 });
  }

  const { errors, data } = validateProduct(body);
  const messages = Object.values(errors);
  if (messages.length > 0) {
    return Response.json({ error: messages[0], errors }, { status: 400 });
  }

  try {
    // The ? placeholders keep user input separate from the SQL (no SQL injection).
    const product = getDb()
      .prepare("INSERT INTO products (name, category, price) VALUES (?, ?, ?) RETURNING *")
      .get(data.name, data.category, data.price);
    return Response.json(product, { status: 201 });
  } catch (error) {
    console.error("POST /api/products failed:", error);
    return Response.json({ error: "Failed to create product" }, { status: 500 });
  }
}
