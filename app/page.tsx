import Image from "next/image";
import Link from "next/link";

export default function Page() {
  return (
    <>
      <Image
        src="/globe.svg"
        alt="next svg"
        loading="eager"
        width={50}
        height={50}
      />
      <h1 className="p-2">
        <Link
          className="rounded-md bg-blue-600 px-4 py-2 text-white"
          href="/dashboard"
        >
          Hello
        </Link>
      </h1>
    </>
  );
}
