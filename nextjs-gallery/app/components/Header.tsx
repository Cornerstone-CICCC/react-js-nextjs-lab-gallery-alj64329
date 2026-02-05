import Link from "next/link"
const Header = () => {
    const menu=[{
        name:"home",
        href:"/"
    },
    {
        name:"gallery",
        href:"/gallery"
    }
    ]
  return (
    <header className="p-4 bg-blue-400 flex justify-between">
        <div className="logo">
            LOGO
        </div>
        
        <nav>
            <ul
            className="flex gap-4">
                {menu.map((item,i)=>(
                    <li key={i}>
                        <Link href={item.href}>{item.name}</Link>
                    </li>
                ))}

            </ul>
        </nav>
    </header>
  )
}

export default Header