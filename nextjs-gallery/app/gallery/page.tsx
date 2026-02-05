
import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import GalleryList from "./components/GalleryList"

export interface Photo{
    albumId:number,
    id:number,
    title:string,
    url:string,
    thumbnailUrl:string
}
const page = async() => {
    const cookiesStore = await cookies()
    const user = cookiesStore.has('gallery-user')

    if(!user){
        redirect("/")
    }

    const res = await fetch("https://jsonplaceholder.typicode.com/photos")
    const data:Photo[] = await res.json()

    const photos= data.splice(0,50).map(p =>{
        return{
        ...p,
        url: "https://placehold.co/600",
        thumbnailUrl: "https://placehold.co/150"
    }})

  return (
    <div>
        <h1>Gallery</h1>
        <div
        className="px-12 pt-8">
        <GalleryList data={photos}/>
        </div>

    </div>
  )
}

export default page