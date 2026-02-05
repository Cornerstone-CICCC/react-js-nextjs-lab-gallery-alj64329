import { cookies } from "next/headers";
import Link from "next/link";


export default async function Home() {
    const cookiesStore = await cookies()
    const user = cookiesStore.has('gallery-user')
  return (
    <div
    className="w-fit mx-auto flex flex-col gap-8 pt-20 text-center">
      <h1
      className="text-2xl font-bold">Welcome </h1>

      {user?
      <Link href="/gallery">See Gallery</Link>:
      <Link href="/login">Login</Link>}
    </div>
  );
}
