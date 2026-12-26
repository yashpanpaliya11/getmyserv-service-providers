export type Provider = {
  id: number;
  name: string;
  category: string;
  city: string;
  description: string;
};

function isProvider(item: unknown): item is Provider {
  if (!item || typeof item !== "object") return false;

  const { id, name, category, city, description } = item as Partial<Provider>;
  return (
    typeof id === "number" && Number.isSafeInteger(id) && id > 0 &&
    [name, category, city, description].every(
      (field) => typeof field === "string" && field.trim() !== "",
    )
  );
}

export function isProviderList(value: unknown): value is Provider[] {
  if (!Array.isArray(value) || !value.every(isProvider)) return false;
  const ids = new Set(value.map((provider) => provider.id));
  return ids.size === value.length;
}
