import { useRef } from 'react'
import logoImage from '../assets/images/logo-inverted.png'
import MenuItem from '../pages/home/MenuItem'
export default function Header() {

  const refEl = useRef<HTMLButtonElement>(null);

  const handleDivElement = () => {
    if (refEl.current?.classList.contains('open')) {
      refEl.current.classList.remove('open');
    } else {
      refEl.current?.classList.add('open');
    }
  }

  return (
    <header className='text-zinc-200'>
      <nav className='sticky flex items-center top-0 bg-linear-to-r from-red-500 to-pink-500 '>
        <div className="flex items-center p-2 gap-2">
          <img
            width={50}
            src={logoImage} alt="logo" />
          <div className='font-bold text-2xl'>
            tw:<span className='text-sky-900 '>mf</span>

          </div>
        </div>

        <div className=' ml-auto cursor-pointer pr-4  block md:hidden'>

          <button onClick={handleDivElement} ref={refEl} id='mobile-menu-button' className='group peer cursor-pointer'>
            <div className="bg-zinc-200 rounded-full h-1 w-8 group-open:rotate-45 top-0 transition-all group-open:top-2 relative "></div>
            <div className="group-open:opacity-0 opacity-100 bg-zinc-200 rounded-full transition-all h-1 w-8 mt-1"></div>
            <div className=" top-0 group-open:-rotate-45 transition-all bg-zinc-200 rounded-full h-1 w-8 mt-1 group-open:-top-2 relative"></div>
          </button>

          <div className='absolute top-[62px] bg-linear-to-r from-red-500 peer-open:block hidden to-pink-500 w-full left-0 '>

            <MenuItem label='Home' />
            <MenuItem label='Lineup' />
            <MenuItem label='Tickets' />
            <MenuItem label='Support' />
          </div>

        </div>


        <div className='flex-1  items-center justify-end md:flex hidden'>



          <MenuItem label='Home' />
          <MenuItem label='Lineup' />
          <MenuItem label='Tickets' />
          <MenuItem label='Support' />





        </div>

      </nav>
    </header>
  )
}
