import React from 'react'
import { flavorlists } from '../constants'
import { useGSAP } from '@gsap/react'

const FlavourSlider = () => {
  useGSAP(()=>{
    const tl=gsap.timeline({
      scrollTrigger:{
        trigger:".flavor-section",
        start:"2% top",
        end:"+=500px",
        scrub:true,

      }
    })

    tl.to(".flavor-section",{
      x:"-500px",
      ease:"power1.inOut"
    })
  })
















  return (
    <div className='slider-wrapper'>
      <div className='flavors'>
        {
          flavorlists.map((flavor)=>{
           return (
             <div key={flavor.name} className={`relative z-30 lg:w-[50vw] w-96 lg:h-[70vh] md:h-[50vh] md:w-[90vw] h-80 flex-none ${flavor.rotation}`}>
              <img src={`/images/${flavor.color}-bg.svg`} className='absolute bottom-0'/>
              <img src={`/images/${flavor.color}-drink.webp`} className='drinks' />
              <img src={`/images/${flavor.color}-elements.webp`} className='elements' />
              <h1>{flavor.name}</h1>

            </div>
           )
          })
        }
      </div>
    </div>
  )
}

export default FlavourSlider