import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { useState } from 'react';
import 'remixicon/fonts/remixicon.css'

function App() {
  const [showContent, setShowContent] = useState(false)
  useGSAP(()=>{
    const tl = gsap.timeline();

    tl.to(".vi-mask-group", {
      rotate: 10,
      duration: 2,
      ease: "power4.easeInOut",
      transformOrigin: "50% 50%"
    })
    .to(".vi-mask-group", {
      scale: 10,
      duration: 2,
      delay: -1.8,
      ease: "Expo.easeInOut",
      transformOrigin: "50% 50%",
      opacity: 0,
      onUpdate: function(){
        if(this.progress() >= .9){
          document.querySelector(".svg").remove();
          setShowContent(true);
          this.kill(); 
        }
      }
    })
  });

  useGSAP(()=>{

    if(!showContent) return;

    gsap.to(".main",{
      rotate: 0,
      scale: 1,
      duration: 2,
      delay: -1,
      ease: "Expo.easeInOut"
    });

    gsap.to(".sky",{
      rotate: 0,
      scale: 1.2,
      delay: -.8,
      duration: 2,
      ease: "Expo.easeInOut"
    });

    gsap.to(".bg",{
      rotate: 0,
      scale: 1.1,
      delay: -.8,
      duration: 2,
      ease: "Expo.easeInOut"
    });
    gsap.to(".character",{
      rotate: 0,
      bottom: "-25%", 
      scale: 1.3,
      delay: -.8,
      duration: 2,
      ease: "Expo.easeInOut"
    });
    gsap.to(".text",{
      rotate: 0,
      scale: 1,
      delay: -.8,
      duration: 2,
      ease: "Expo.easeInOut"
    });

    const main = document.querySelector(".main");

    main?.addEventListener("mousemove",(e)=>{
      const xMove = (e.clientX / window.innerWidth - 0.5) * 40;
      gsap.to(".image-div .text", {
        
        x: `${xMove * 0.4}%`
      });
      gsap.to(".sky",{
        x: xMove
      });
      gsap.to(".bg",{
        x: xMove * 1.7 
      });
      
    })
  },[showContent]);

  return (
    <>
    {/* svg-section */}
    <div className="svg flex items-center justify-center fixed top-0 left-0 `z-[2]` w-full h-screen overflow-hidden bg-black">

      <svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice">
        <defs>
          <mask id="viMask">
            <rect width="100%" height="100%" fill="black" />
            <g className="vi-mask-group">

            <text
              x="50%"
              y="50%"
              fontSize="250"
              textAnchor="middle"
              fill="white"
              dominantBaseline="central"
              fontFamily="Arial Black"
              >
              VI
            </text>
              </g>
            
          </mask>
        </defs>

        <image
          href="/background.png"
          width="100%"
          height="100%"
          preserveAspectRatio="xMidYMid slice"
          mask="url(#viMask)"
          />
      </svg>
    </div>

    {showContent &&(
      <div className="main w-full rotate-[-10deg] scale-[1.5]"> 
          {/* hero-section */}
          <div className="landing overflow-hidden relative h-screen w-full bg-black">
          {/* Navbar-section */}
            <div className="navbar absolute top-0 left-0 py-6 px-6 z-10 w-full">
                <div className="logo flex gap-5">
                  <div className="lines flex flex-col gap-[4px]">
                    <div className="line w-13 h-1.5 bg-white"></div>
                    <div className="line w-8 h-1.5 bg-white"></div>
                    <div className="line w-5 h-1.5 bg-white"></div>
                  </div>
                  <h3 className="text-3xl -mt-[9px] leading-none text-white">Rockstar</h3>
                </div>
            </div>
           
          {/* images-section */}
            <div className="image-div relative overflow-hidden h-screen w-full ">
              <img
               className="sky scale-[1.5] rotate-[-30deg] h-full w-full object-cover" 
               src="/sky.png" 
               alt="Sky" 
               />
              <img
               className="bg scale-[1.8] rotate-[-25deg] absolute top-0 left-0 h-full w-full object-cover" 
               src="/background.png" 
               alt="GTA-VI Background" 
               />
                <div className="text flex flex-col gap-3 absolute top-12 left-[50%] -translate-x-1/2 text-white scale-[1.4] rotate-[-10deg]">
                  <h1 className="text-[6rem] leading-none -ml-18">grand</h1>
                  <h1 className="text-[6rem] leading-none ml-18">theft</h1>
                  <h1 className="text-[6rem] leading-none -ml-18">auto</h1>
                </div>

               <img
               className="character absolute -bottom-[120%] left-1/2 -translate-x-1/2 scale-[2]
               rotate-[-20deg]" 
               src="/girl.png" 
               width="500"
               alt="Girl" 
               />


            </div>
          {/* bottomBar */}
            <div className="bottomBar text-white w-full py-15 px-10 absolute bottom-0 left-0  bg-gradient-to-t from-black to-transparent">

              <div className="flex items-center gap-4">
              <i className="text-4xl ri-arrow-down-line"></i>
              <h3 className="text-xl font-[Halvetica_Now_Dispaly]">Scroll Down</h3>
              </div>

                <img
                className="absolute top-1/2 left-1/2 h-[55px] -translate-x-1/2 -translate-y-1/2"
                src="/console.png" alt="Gaming console" />
            </div>
          </div>
        {/* section-2 */}
        <div className="h-screen w-full flex items-center justify-center bg-black overflow-hidden">
          {/* container */}
        <div className="wrapper h-full w-full flex text-white ">

            <div className="limg relative w-1/2 h-full">
              <img
               className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
               src="/drippyGirl.png" alt="Drippy Girl" />
            </div>

        <div className="rg w-[40%] py-30">
          <h1 className="text-7xl">Still Running,</h1>
          <h1 className="text-7xl">Not Hunting</h1>
          <p className="mt-10 text-md font-[Helvetice_Now_Display]">Lorem ipsum dolor sit amet consectetur adipisicing elit. Modi explicabo, repellat ullam recusandae quidem neque expedita vitae minima voluptate dignissimos eaque fuga voluptas.</p>
          <p className="mt-3 text-md font-[Helvetice_Now_Display]">Lorem ipsum dolor sit amet, consectetur adipisicing elit.</p>
          <p className="mt-3 text-md font-[Helvetice_Now_Display]">Lorem ipsum dolor sit amet, consectetur adipisicing elit.</p>
          <button className="bg-yellow-500 py-4 px-8 rounded text-black text-2xl mt-3 ">Download Now</button>
        </div>

        </div>
        </div>

      </div> 
    )}
    
    </>
  );
}

export default App;
