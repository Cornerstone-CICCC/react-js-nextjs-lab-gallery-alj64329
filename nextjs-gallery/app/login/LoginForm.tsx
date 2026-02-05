'use client'

import { useRouter } from "next/navigation"
import { SubmitEvent, useState } from "react"


const LoginForm = () => {
    const [username, setUsename] = useState<string>("")
    const navigate = useRouter()

    const handleSubmit =async(e:SubmitEvent<HTMLFormElement>)=>{
        e.preventDefault()
        if(username.trim().length===0){
            console.log("username cannot be empty")
            return
        }
    try {
      const res = await fetch('/api/login', {
        method: 'POST',
        credentials: 'include',
        body: JSON.stringify({
          username,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        console.error('Unable to log in');
        return;
      }
      alert(data.message);
      navigate.push("/gallery")
    } catch (err) {
      console.error(err);
    }
    }

  return (
    <form
    onSubmit={handleSubmit}
    className="p-8">
        <div>
            Login Form
        </div>

        <div
        className="flex gap-4">
            <label>Username:</label>
            <input type="text" name="username"
            className="border-b"
            value={username}
            onChange={(e)=>setUsename(e.target.value)} />
        </div>

        <button
        type="submit">
            Login
        </button>

    </form>
  )
}

export default LoginForm