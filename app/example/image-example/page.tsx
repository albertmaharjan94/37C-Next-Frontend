import Image from "next/image";
import img2 from "@/app/assets/img2.jpg";

export default function Page() {
    return (
        <div>
            <div className="p-2 border">
                Img Tag: URL
                <img src="https://images.unsplash.com/photo-1510519138101-570d1dca3d66?q=80&amp;w=1147&auto=format" alt="Blog cover image" />
            </div>
            {/* horizontal line */}
            <div className="my-2 border-b"></div>
            <div className="p-2 border">
                Next Image Tag: URL
                <Image src="https://images.unsplash.com/photo-1510519138101-570d1dca3d66?q=80&amp;w=1147&auto=format"
                    alt="Blog cover image" loading="lazy" width={200} height={200}
                />
            </div>
            <div className="my-2 border-b"></div>
            <div className="p-2 border">
                Img Tag: Local
                <img src="/img.jpg"
                    alt="Blog cover image" 
                />
            </div>
            <div className="my-2 border-b"></div>   
            <div className="p-2 border">
                Next Image Tag: Local
                <Image src="/img.jpg"
                    alt="Blog cover image" width={100} height={100}
                />
            </div>

            <div className="my-2 border-b"></div>
            <div className="p-2 border">
                Next Image Tag: Local Import
                <Image src={img2}
                    alt="Blog cover image" width={100} height={100}
                />
            </div>
        </div>
    );
}