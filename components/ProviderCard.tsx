import type { Provider } from "@/lib/provider";
import { Icon } from "./Icon";

export function ProviderCard({ provider }: { provider: Provider }) {
  const { name, city, category, description } = provider;
  const initials = name.split(/\s+/).map((part) => part[0]).join("");

  return (
    <article>
      <div className="profile">
        <span className="initials" aria-hidden="true">{initials}</span>
        <div>
          <h2>{name}</h2>
          <p className="city"><Icon name="pin" size={16} />{city}</p>
        </div>
        <span className="category">{category}</span>
      </div>
      <p className="description">{description}</p>
    </article>
  );
}
