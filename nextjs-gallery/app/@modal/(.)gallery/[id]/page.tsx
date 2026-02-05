import { Photo } from '@/app/gallery/page';
import Image from 'next/image';
import React from 'react'

type Props = {
  params: Promise<{ id: string }>;
};

const page = async({params}: Props) => {
    const {id} = await params
    let photo:Photo

    try{
        const res = await fetch(`https://jsonplaceholder.typicode.com/photos/${id}`)
        const data = await res.json()

        photo = {
            ...data,
            url:"https://placehold.co/600",
            thumbnailUrl:"https://placehold.co/150"
            }
    }catch(err){
        console.log(err)
        throw new Error('Unable to show photo')
    }
  return (
    <div className="fixed top-0 left-0 w-screen h-screen bg-black/50 flex justify-center items-center">
      <div className="bg-white rounded-lg p-6">
        <h1 className="font-bold text-md">{photo.title}</h1>
        <Image
        src={photo.url}
        width={300}
        height={300}
        alt={photo.title}
        unoptimized
        className='mx-auto'/>
        <a className="border p-1" href="/gallery">
          Close
        </a>
      </div>
    </div>
  )
}

export default page