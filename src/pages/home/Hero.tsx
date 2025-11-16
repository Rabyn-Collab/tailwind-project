import logo from '../../assets/images/logo.png'
export default function Hero() {
  return (
    <div className="flex flex-col items-center justify-center h-[calc(100vh-200px)] bg-cover bg-center bg-fixed min-h-[400px]] bg-[url('./assets/images/hero.jpg')] text-white">

      <div className="bg-white/30 py-2 px-4 rounded-xl text-center backdrop-blur-md">
        <div className="relative">
          <img src={logo} alt="logo" width={175} />

          <div className='flex items-center justify-center mt-[-70px] mb-5'>
            <div className='bg-pink-500 w-14 h-14 rounded-full flex justify-center items-center gap-1'>
              <div className='h-2 w-1 bg-pink-300 rounded-full animate-wavey '></div>
              <div className='h-3 w-1 bg-pink-200 rounded-full animate-wavey'></div>
              <div className='h-4 w-1 bg-pink-100 rounded-full animate-wavey'></div>
              <div className='h-3 w-1 bg-pink-100 rounded-full animate-wavey'></div>
              <div className='h-2 w-1 bg-pink-300 rounded-full animate-wavey'></div>
            </div>
          </div>


        </div>
        <div className='text-2xl font-bold '>
          tw:<span className='text-sky-900 '>mf</span>
        </div>

      </div>
      <p className='font-bold mt-3 text-sm'>Keep me updated with news and promotions</p>
      <form className='mt-3 flex gap-2'>
        <input className='rounded-sm border-2 border-white/40 bg-white/30 backdrop-blur-md p-2 font-bold text-sky-900 placeholder-zinc-500 caret-pink-500 outline-pink-500 focus:outline' type="email" placeholder='email' />
        <button type='submit' className='cursor-pointer rounded-sm bg-pink-500 py-2 px-4 font-bold transition-colors hover:bg-sky-900 hover:shadow-lg hover:shadow-black/20'>Subscribe</button>

      </form>


    </div>
  )
}
