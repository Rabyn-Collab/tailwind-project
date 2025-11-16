interface BandMemberProps {
  id: number,
  artist: string,
  date: string
}

export default function BandMember({ artist, date, id }: BandMemberProps) {
  return (
    <div className="min-w-[80%] md:min-w-[40%]">
      <div
        style={{ backgroundImage: `url("images/band${id}.jpg")` }}
        className="  h-80 w-full snap-center rounded-xl bg-cover shadow-md shadow-black/20">
      </div>
      <h5 className="mt-2">{artist}</h5>
      <h6>{date}</h6>


    </div>
  )
}
