/*export default function Home()
{
  return(
    <h1>Welcome to the Home Page</h1>
  )
}*/
//Link Components
/*import Link from 'next/link'

export default function Home() {
  return (
    <div>
      <h1>Welcome to the Home Page</h1>
      <Link href="/about">About</Link>
      <br/>
      <Link href="/contact">Contact</Link>
    </div>
  )
}*/

//useRouter

// 'use client';

/*import { useRouter } from 'next/navigation'

export default function Home() {
  const router = useRouter();

  return(
    <div>
      <h1>Welcome to the Home Page</h1>
      <button onClick={() => router.push('/about')}>About</button>
      <br/>
      <button onClick={() => router.push('/contact')}>Contact</button>
    </div>

  )
}*/

//useReplace

// import { useRouter } from 'next/navigation'

/*export default function Home() {
  const router = useRouter();

  return(
    <div>
      <h1>Welcome to the Home Page</h1>
      <button onClick={() => router.replace('/about')}>About</button>
      <br/>
      <button onClick={() => router.replace('/contact')}>Contact</button>
    </div>
    
  )
}*/
//back and forward

/*export default function Home() {
  const router = useRouter();
  
  return(
    <div>
      <h1>Welcome to the Home Page</h1>
      <button onClick={() => router.back()}>Back</button>
      <br/>
      <button onClick={() => router.forward()}>Forward</button>
    </div>

  )
}*/

'use client';

import { useRouter } from 'next/navigation'

export default function Home() {
  const router = useRouter();

  return(
    <div>
      <h1>Welcome to the Home Page</h1>
      <button onClick={() => router.push('/about')}>About</button>
      <br/>
      <button onClick={() => router.push('/contact')}>Contact</button>
    </div>

  )
}




