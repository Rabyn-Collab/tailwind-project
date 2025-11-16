import logoImage from '../assets/images/logo-inverted.png'
import MenuItem from '../pages/home/MenuItem'
export default function Header() {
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
          <div id='mobile-menu-button'>
            <div className="bg-zinc-200 rounded-full h-1 w-8"></div>
            <div className="bg-zinc-200 rounded-full h-1 w-8 mt-1"></div>
            <div className="bg-zinc-200 rounded-full h-1 w-8 mt-1"></div>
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
