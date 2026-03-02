import Image from "next/image";



export default async function Home() {
  const base = process.env.INTERNAL_API_BASE ?? process.env.NEXT_PUBLIC_API_BASE;
  const res = await fetch(`${base}/api/hello`, { cache: "no-store" });
  const data =await res.json();


  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold">Frontend</h1>
      <pre className="mt-4">{JSON.stringify(data, null, 2)}</pre>
    </main>
  );
}
