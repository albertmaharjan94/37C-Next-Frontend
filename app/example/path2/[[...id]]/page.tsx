// app/example/path2/[[...id]]/page.tsx
export const instant = false; // suspense fallback is not supported for this route

type PageProps = {
  params: Promise<{ id?: string[] }>;
  searchParams: Promise<{ download?: string }>;
};

export default async function Path2Page({ params, searchParams }: PageProps) {
  const { id } = await params;
  const { download } = await searchParams;

  const fullPath = id?.join("/") ?? "";

  return (
    <main>
      <h1>Files: /{fullPath}</h1>
      <p>Download: {download ?? "false"}</p>
    </main>
  );
}