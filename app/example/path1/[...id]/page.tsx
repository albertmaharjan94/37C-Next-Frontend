export const instant = false; // suspense fallback is not supported for this route

export default async function Page({
    params
}: {
    params: Promise<{ id: string[] }>;
}) {
    const { id } = await params;
    return (
        <div>
            [...id] Page :: 
            {id.join("/")}
        </div>
    );
}