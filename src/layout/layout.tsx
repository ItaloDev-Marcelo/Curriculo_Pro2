import { useState } from 'react'
import Nav from '../components/Nav'
import Main from './Main'

export const Layout = () => {
  const [dark, setDark] = useState(false);
  const hundleDark = () => setDark(!dark);

  return (
    <div className='flex flex-row relative'>
        <Nav dark={dark} hundleDark={hundleDark} />
        {/* <Main /> */}
    </div>
  )
}
