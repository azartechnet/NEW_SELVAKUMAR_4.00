"use client"
import {useRouter} from 'next/navigation'

export default function Contact() {
    const router = useRouter();

    return(
        <div>
            <h1>ContactPage</h1>
            <p>
                This is a Student Management Application
            </p>
            <button onClick={()=>router.push("/")}>GoHome</button>
        </div>
    )
}