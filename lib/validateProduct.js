function validateText(value, label, maxLength) {
  const text = typeof value === "string" ? value.trim() : "";
  if (!text) return { error: `${label} is required` };
  if (text.length > maxLength) {
    return { error: `${label} must be ${maxLength} characters or fewer` };
  }
  return { text };
}

function validatePrice(value) {
  // Checked first because Number("") and Number(null) are 0, which would pass as valid.
  if (value === undefined || value === null || String(value).trim() === "") {
    return { error: "Price is required" };
  }
  // Only numbers and strings: Number(true) is 1 and Number([5]) is 5.
  const isNumberOrString = typeof value === "number" || typeof value === "string";
  const price = Number(value);
  if (!isNumberOrString || !Number.isFinite(price)) {
    return { error: "Price must be a valid number" };
  }
  if (price < 0) return { error: "Price cannot be negative" };
  return { price: Number(price.toFixed(2)) };
}

// Returns { errors, data }. The input is valid when errors is empty.
// Used by the API (source of truth) and by the form (instant feedback).
export function validateProduct(input) {
  const name = validateText(input?.name, "Name", 100);
  const category = validateText(input?.category, "Category", 50);
  const price = validatePrice(input?.price);

  const errors = {};
  if (name.error) errors.name = name.error;
  if (category.error) errors.category = category.error;
  if (price.error) errors.price = price.error;

  return {
    errors,
    data: { name: name.text, category: category.text, price: price.price },
  };
}
