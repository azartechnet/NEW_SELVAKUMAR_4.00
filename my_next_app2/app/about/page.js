// export default function About()
// {
//   return(
//     <h1>Welcome to the About Page</h1>
//   )
// }


//usePathname

'use client';

import { usePathname } from 'next/navigation'

/*export default function About() {
  const pathname = usePathname();
  return(
    <div>
      <h1>Welcome to the About Page</h1>
      <p>Current Pathname: {pathname}</p>
    </div>
  )
}*/

//useSearchParams

import { useSearchParams } from 'next/navigation'

export default function About() {
  const searchParams = useSearchParams();
  const name = searchParams.get('name');
  const age = searchParams.get('age');
  

  return(
    <div>
      <h1>Welcome to the About Page</h1>
      <p>Name: {name}</p>
      <p>Age: {age}</p>
    </div>
  )
}
