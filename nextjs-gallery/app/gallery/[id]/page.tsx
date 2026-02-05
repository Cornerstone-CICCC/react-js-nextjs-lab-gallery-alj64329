
import Image from 'next/image';
import { Photo } from '../page';

type Props = {
  params: Promise<{ id: string }>;
};

const page = async({params}: Props) => {
  const {id} = await params
  const res = await fetch(`https://jsonplaceholder.typicode.com/photos/${id}`)
  const data:Photo= await res.json()

  const photo = 
     {
      ...data,
      url:"https://placehold.co/600",
      thumbnailUrl:"https://placehold.co/150"
    }

  return (
    <div
    className='w-fit mx-auto py-8'>
      <div
      className='w-fit'>
      <div>{photo.title}</div>
      <Image
      src={photo.url}
      alt={photo.title}
      width={600}
      height={600}
      unoptimized/>
      </div>

    </div>
  )
}

export default page