import sprinkles from "./assets/sprinkles-1.png"
import donut from "./assets/donut-2.png"
import donut3 from "./assets/donut-8.jpg"
import donut4 from "./assets/donut-10.jpg"
import donut5 from "./assets/donut-5.jpg"
import donut6 from "./assets/donut-6.jpg"
import donut7 from "./assets/donut-7.jpg"
import Donut from "./Donut"
import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Flip } from "gsap/Flip"

function App() {

  useGSAP(() => {
    gsap.registerPlugin(ScrollTrigger, Flip)
    gsap.context(() => {
        const secondState = Flip.getState(".second")
        const thirdState = Flip.getState(".third")

        const flipConfig = {
          rotate: -360,
          ease: "none",
          duration: 1
        }

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: ".section-1",
            start: "clamp(center center)",
            endTrigger: ".third",
            end: "clamp(center top)",
            scrub: 1,
            ease: "none"
          }
        })

        tl.add(Flip.fit(".donut", secondState, flipConfig))
        tl.add(Flip.fit(".donut", thirdState, flipConfig))
    })
  })

  return (
    <>
      <section className="relative h-screen section-1">
        <div
          style={{ backgroundImage: `url(${sprinkles})`, backgroundSize: 350 }}
          className="absolute top-0 left-[35%] bg-no-repeat w-full h-full"
        >
        </div>
        <div className="flex justify-center items-center h-full">
          <div className="text-white flex text-[10rem] uppercase tracking-widest">
            <h1>DOU</h1>
            <h1>nts</h1>
          </div>

          <div 
            style={ {backgroundImage: `url(${donut})`} }
            className="donut absolute bg-cover bg-center h-96 w-96 -translate-x-10 z-30"
          >

          </div>
        </div>
      </section>

      <section className="h-screen relative">
        <div className="h-full flex items-center justify-center">
          <div className="flex-1/2">
            <div className="absolute top-1/2 left-1/12 -translate-y-1/2 h-72 w-72 second">
            </div>
          </div>
          <div className="flex-1/2 p-20 space-y-4">
            <h2 className="text-4xl font-bold">
              Where Every Bite is Worth <br /> the Calories
            </h2>
            <p className="leading-7 opacity-50">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Nihil et ratione, explicabo dignissimos tempora a adipisci tenetur ab dicta, ipsa iste aspernatur libero delectus ad suscipit harum! Harum reiciendis vero perferendis quis architecto omnis! Aliquid?
            </p>
          </div>
        </div>
      </section>

      <section className="relative flex items-center justify-center h-screen p-20">
        <div className="grid grid-cols-3 gap-14 place-content-center">
          <Donut img={donut3} indx="1"/>
          <Donut img={donut4} indx="2"/>
          <Donut img={donut} indx="3"/>
          <Donut img={donut5} indx="4"/>
          <Donut img={donut6} indx="5"/>
          <Donut img={donut7} indx="6"/>
        </div>
      </section>
    </>
  )
}

export default App
