import Image from "next/image";
import  Wrapper  from "@/app/components/Wrapper";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faThumbsUp } from "@fortawesome/free-solid-svg-icons"


export default function Home() {
  return (
    <div className="font-sans w-[100%] h-[auto] p-2 bg-[#081828] text-[#fff]">

      <Wrapper/>
      

      {/* <Header/> */}
      {/* <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
        <FontAwesomeIcon icon={faThumbsUp} />
        <h1 className="text-4xl font-mona font-extrabold">Hellow world</h1>
      </main> */}
    </div>
  );
}
