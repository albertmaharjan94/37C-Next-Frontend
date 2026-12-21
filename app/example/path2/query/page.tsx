// app/example/path2/[[...id]]/page.tsx
export const instant = false; // suspense fallback is not supported for this route

type PageProps = {
  searchParams: Promise<{ download?: string, page?: string, size?: string }>;
};

export default async function Path2Page({ searchParams }: PageProps) {
  const { download, page, size } = await searchParams;


  return (
    <main>
      <p>Download: {download ?? "false"}</p>
      <p>Page: {page ?? "false"}</p>
      <p>Size: {size ?? "false"}</p>
    </main>
  );
}