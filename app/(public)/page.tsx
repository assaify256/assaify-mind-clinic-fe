import Image from "next/image";
import Logo from "@/public/logo.png"

export default function Page(){
    return (
        <main>
            <header>
                <Image src={Logo} alt="App Logo" width={72}/>
            </header>
        </main>
    )
}