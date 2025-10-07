import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <div className="flex justify-center text-white h-[44vh] flex-col items-center gap-4">
        <div className="text-5xl font-bold flex justify-center items-center">Buy me a Chai <span><img width={58} className="invertImg" src="/tea.gif" alt="" /></span></div>
        <p>A crownfunding Platform for creators. Get funded by your fans and Followers.
          Start Now! </p>
        <div><Link href={"/login"}>
          <button type="button" className="text-white bg-gradient-to-r
         from-purple-500 to-pink-500 hover:bg-gradient-to-l focus:ring-4 
         focus:outline-none focus:ring-purple-200 dark:focus:ring-purple-800 
         font-medium rounded-lg text-sm px-5 py-2.5 text-center
          me-2 mb-2">Start Here</button></Link>
           <Link href='/about'>
          <button type="button" className="text-white bg-gradient-to-r
         from-purple-500 to-pink-500 hover:bg-gradient-to-l focus:ring-4 
         focus:outline-none focus:ring-purple-200 dark:focus:ring-purple-800 
         font-medium rounded-lg text-sm px-5 py-2.5 text-center
          me-2 mb-2">Read More</button></Link>
        </div>
      </div>

      <div className="bg-white h-1 opacity-10">
      </div>

      <div className="text-white mx-auto container pb-32 pt-14">
        <h2 className="text-3xl font-bold text-center mb-14">Your fans can buy you a Chai</h2>
        <div className="flex justify-around gap-5">
          <div className="item space-y-3 flex flex-col justify-center items-center">
            <img className="bg-slate-400 p-1 rounded-full text-black" width={88} src="/man.gif" alt="" />
            <p className="font-bold">Fans want to Help!</p>
            <p className=" text-center">Your fans are available to Help you</p>
          </div>
          <div className="item space-y-3 flex flex-col justify-center items-center">
            <img className="bg-slate-400 p-1 rounded-full text-black" width={88} src="/coin.gif" alt="" />
            <p className="font-bold">Fans want to Help!</p>
            <p className=" text-center">Your fans are available to Help you</p>
          </div>
          <div className="item space-y-3 flex flex-col justify-center items-center">
            <img className="bg-slate-400 p-1 rounded-full text-black" width={88} src="/group.gif" alt="" />
            <p className="font-bold">Fans want to Help!</p>
            <p className=" text-center">Your fans are available to Help you</p>
          </div>
        </div>
      </div>

      <div className="bg-white h-1 opacity-10">
      </div>

      <div className="text-white mx-auto container pb-32 pt-14 flex flex-col justify-center items-center ">
        <h2 className="text-3xl font-bold text-center mb-14">Learn more about this project</h2>
        <iframe width="500" height="275"
         src="https://www.youtube.com/embed/CF52N-w4anI?si=gIexYGLeBcZc9zrQ"
          title="YouTube video player" frameBorder="0" 
          allow="accelerometer; autoplay; clipboard-write;
           encrypted-media; gyroscope; picture-in-picture; web-share" 
           referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
      </div>


    </>
  );
}
