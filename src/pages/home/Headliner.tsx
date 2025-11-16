import { useRef } from "react";
import BandMember from "../../components/BandMember";

export default function Headliner() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollLeft = () => {
    scrollRef.current?.scrollBy({ left: -300, behavior: "smooth" });
  };

  const scrollRight = () => {
    scrollRef.current?.scrollBy({ left: 300, behavior: "smooth" });
  };
  return (
    <div className="max-w-5xl  mx-auto mt-20 ">
      <h2>Headliner</h2>
      <p>Experience the sonic delight from these made-up artists across 7 days that music fans are calling "one of athe many gigs that will happen this year"</p>


      <div className="flex ">
        <div onClick={scrollLeft} className="text-5xl flex justify-center items-center cursor-pointer p-2 relative -top-8">
          <i className="fas fa-angle-left"></i>
        </div>
        <div ref={scrollRef} className="flex-1 mt-4 flex w-full gap-4 pb-5 snap-x overflow-x-auto">
          <BandMember id={1} artist="Corduroy Gary" date="1st July 9pm - Main Stage" />
          <BandMember id={2} artist="Corduroy Gary" date="1st July 9pm - Main Stage" />
          <BandMember id={3} artist="Corduroy Gary" date="1st July 9pm - Main Stage" />
          <BandMember id={4} artist="Corduroy Gary" date="1st July 9pm - Main Stage" />
          <BandMember id={5} artist="Corduroy Gary" date="1st July 9pm - Main Stage" />
          <BandMember id={6} artist="Corduroy Gary" date="1st July 9pm - Main Stage" />
          <BandMember id={7} artist="Corduroy Gary" date="1st July 9pm - Main Stage" />
        </div>
        <div onClick={scrollRight} className="text-5xl flex justify-center items-center cursor-pointer p-2 relative -top-8">
          <i className="fas fa-angle-right"></i>
        </div>
      </div>







    </div>
  )
}
