
export default function MenuItem({ label }: { label: string }) {
  return (
    <div className='relative flex h-full  text-pink-200 p-4 cursor-pointer font-bold hover:text-zinc-200 hover:bg-white/10 transition-colors ease-in-out justify-center group'>

      <span>{label}</span>
      {label === 'Tickets' && <div className="bg-pink-500 absolute top-full right-0 group-hover:block hidden whitespace-nowrap rounded-b-md text-right">

        <div className="p-4 font-bold hover:bg-white/5 hover:text-zinc-200 transition-colors ease-in-out cursor-pointer text-pink-200">
          <span>Single day ticket</span>
        </div>
        <div className="p-4 font-bold hover:bg-white/5 hover:text-zinc-200 transition-colors ease-in-out cursor-pointer text-pink-200">
          <span>7 day ticket</span>
        </div>

      </div>}





    </div>
  )
} 
