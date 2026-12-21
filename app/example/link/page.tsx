'use client'
import { useRouter } from 'next/navigation'
import Link from "next/link";

export default function Page() {
    const router = useRouter();
    const handleClick = () => {
        router.push('/example/image-example');
    }

    return (
        <div>
            <a href={`/example/image-example`} className="border m-2 ghost-pill mt-4 inline-block">
                Go to /example/image-example
            </a>

            <Link href={`/example/image-example`} className="border m-2 ghost-pill mt-4 inline-block">
                Go to /example/image-example
            </Link>

            <button onClick={handleClick} className="border m-2 ghost-pill mt-4 inline-block">
                Go to /example/image-example
            </button>
        </div>
    );
}