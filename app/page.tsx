import Image from "next/image";
import { Directory } from "@/components/Directory";
import { Icon } from "@/components/Icon";

export default function Home() {
  return (
    <>
      <header>
        <div className="container top-bar">
          <div className="brand">
            <Image src="/icon.svg" alt="" width={34} height={34} unoptimized />
            GetMyServ
          </div>
          <a href="/api/providers" target="_blank" rel="noopener noreferrer">
            View API <Icon name="external" size={16} />
          </a>
        </div>
      </header>
      <main className="container">
        <h1>Service Providers</h1>
        <Directory />
      </main>
    </>
  );
}
