'use client'

import Image from "next/image"
import { Photo } from "../page"
import Link from "next/link"

type Props = {
    data:Photo[]
}

const GalleryList = ({data}: Props) => {
  return (
    <div
    className="flex gap-4 flex-wrap">
        {data.map(p=>(
            <Link
            key={p.id}
            href={`/gallery/${p.id}`}>
            <div>
                <Image 
                src={p.thumbnailUrl}
                alt={p.title}
                width={150}
                height={150}
                unoptimized
                />
            </div>
            </Link>
        ))}

    </div>
  )
}

export default GalleryList