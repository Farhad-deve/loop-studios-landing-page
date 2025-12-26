import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [active, setActive] = useState(false)

  useEffect(() => {
    if (active) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }

    return () => {
      document.body.style.overflow = 'auto';
    }
  }, [active])

  const handleClick = () => {
    setActive(active => !active)
  }

  return (
    <>
      <header className='d-flex align-i-center just-c-sb pos-a width-100'>
        <div>
          <a href="index.html">
            <img src="/assets/images/logo.svg" alt="" />
          </a>
        </div>

        <div>
          <nav>
            <ul className={'d-flex gap-5r font-f-a flex-column-mob tr-a-03s-ea mobile-menu' + (active ? ' active' : '')}>
              <div className='hide-des'>
                <div className='d-flex just-c-sb align-i-center'>
                  <img src="/assets/images/logo.svg" alt="" />
                  <img onClick={handleClick} src="/assets/images/icon-close.svg" alt="" className='cursor-p hide-des' />
                </div>
              </div>
              <div className='d-flex flex-column-mob gap-1-5r'>
                <li className='tr-a-03s-ea'><a href="#" className='color-w'>About</a></li>
                <li className='tr-a-03s-ea'><a href="#" className='color-w'>Careers</a></li>
                <li className='tr-a-03s-ea'><a href="#" className='color-w'>Events</a></li>
                <li className='tr-a-03s-ea'><a href="#" className='color-w'>Products</a></li>
                <li className='tr-a-03s-ea'><a href="#" className='color-w'>Support</a></li>
              </div>
            </ul>
            <img onClick={handleClick} src="/assets/images/icon-hamburger.svg" alt="" className='cursor-p hide-des' />
          </nav>
        </div>
      </header>

      <main>
        <section className='e-pad sec-1 d-flex align-i-center'>
          <h1 className='color-w font-w-300 font-f-j-s text-hero pad-2-5r'>IMMERSIVE<br></br> EXPERIENCES<br></br> THAT DELIVER</h1>
        </section>

        <section className='e-pad d-flex align-i-center flex-column-tab text-center-tab'>
          <picture>
            <source media='(max-width: 500px)' srcSet='/assets/images/mobile/image-interactive.jpg' />

            <img src="/assets/images/desktop/image-interactive.jpg" alt="" className='interactive-img' />
          </picture>

          <div className='d-flex flex-column gap-2r bg-w pad-4r interactive-texts'>
            <h1 className='font-w-300 font-f-j-s color-black interactive-text'>THE LEADER IN INTERACTIVE VR</h1>

            <p className='font-f-a line-height-1-7'>
              Founded in 2011, Loopstudios has been producing world-class<br className='hide-mob'></br>
              virtual reality projects for some of the best companies around the<br className='hide-tab'></br>
              globe. Our award-winning creations have transformed<br className='hide-tab'></br>
              businesses through digital experiences that bind to their brand.
            </p>
          </div>
        </section>

        <section className='e-pad d-flex flex-column gap-2-5r font-f-j-s'>
          <div className='d-flex align-i-center just-c-sb'>
            <h1 className='color-black font-w-300'>OUR CREATIONS</h1>
            <button className='lett-sp-3 see-all-btn bg-w font-f-a cursor-p tr-a-03s-ea hide-mob'>SEE ALL</button>
          </div>

          <div className='d-grid gr-t-c-4r-1fr gap-1-5r'>
            <div className="tr-a-03s-ea cursor-p card pos-r">
              <picture>
                <source media='(max-width: 500px)' srcSet='/assets/images/mobile/image-deep-earth.jpg' />

                <img src="/assets/images/desktop/image-deep-earth.jpg" alt="" className='width-100' />
              </picture>

              <h1 className='color-w pos-a left-1-5r bottom-2-5r font-w-300 z-index-1'>DEEP<br></br> EARTH</h1>
            </div>

            <div className="tr-a-03s-ea cursor-p card pos-r">
              <picture>
                <source media='(max-width: 500px)' srcSet='/assets/images/mobile/image-night-arcade.jpg' />

                <img src="/assets/images/desktop/image-night-arcade.jpg" alt="" className='width-100' />
              </picture>

              <h1 className='color-w pos-a left-1-5r bottom-2-5r font-w-300 z-index-1'>NIGHT<br></br> ARCADE</h1>
            </div>

            <div className="tr-a-03s-ea cursor-p card pos-r">
              <picture>
                <source media='(max-width: 500px)' srcSet='/assets/images/mobile/image-soccer-team.jpg' />

                <img src="/assets/images/desktop/image-soccer-team.jpg" alt="" className='width-100' />
              </picture>

              <h1 className='color-w pos-a left-1-5r bottom-2-5r font-w-300 z-index-1'>SOCCER<br></br> TEAM VR</h1>
            </div>

            <div className="tr-a-03s-ea cursor-p card pos-r">
              <picture>
                <source media='(max-width: 500px)' srcSet='/assets/images/mobile/image-grid.jpg' />

                <img src="/assets/images/desktop/image-grid.jpg" alt="" className='width-100' />
              </picture>

              <h1 className='color-w pos-a left-1-5r bottom-2-5r font-w-300 z-index-1'>THE<br></br> GRID</h1>
            </div>

            <div className="tr-a-03s-ea cursor-p card pos-r">
              <picture>
                <source media='(max-width: 500px)' srcSet='/assets/images/mobile/image-from-above.jpg' />

                <img src="/assets/images/desktop/image-from-above.jpg" alt="" className='width-100' />
              </picture>

              <h1 className='color-w pos-a left-1-5r bottom-2-5r font-w-300 z-index-1'>FROM UP<br></br> ABOVE VR</h1>
            </div>

            <div className="tr-a-03s-ea cursor-p card pos-r">
              <picture>
                <source media='(max-width: 500px)' srcSet='/assets/images/mobile/image-pocket-borealis.jpg' />

                <img src="/assets/images/desktop/image-pocket-borealis.jpg" alt="" className='width-100' />
              </picture>

              <h1 className='color-w pos-a left-1-5r bottom-2-5r font-w-300 z-index-1'>POCKET<br></br> BOREALIS</h1>
            </div>

            <div className="tr-a-03s-ea cursor-p card pos-r">
              <picture>
                <source media='(max-width: 500px)' srcSet='/assets/images/mobile/image-curiosity.jpg' />

                <img src="/assets/images/desktop/image-curiosity.jpg" alt="" className='width-100' />
              </picture>

              <h1 className='color-w pos-a left-1-5r bottom-2-5r font-w-300 z-index-1'>THE<br></br> CURIOSITY</h1>
            </div>

            <div className="tr-a-03s-ea cursor-p card pos-r">
              <picture>
                <source media='(max-width: 500px)' srcSet='/assets/images/mobile/image-fisheye.jpg' />

                <img src="/assets/images/desktop/image-fisheye.jpg" alt="" className='width-100' />
              </picture>

              <h1 className='color-w pos-a left-1-5r bottom-2-5r font-w-300 z-index-1'>MAKE IT<br></br> FISHEYE</h1>
            </div>
          </div>

          <button className='lett-sp-3 see-all-btn bg-w font-f-a cursor-p tr-a-03s-ea hide-des'>SEE ALL</button>
        </section>
      </main>

      <footer className='bg-black e-pad d-flex align-i-center just-c-sb flex-column-mob gap-1-5r'>
        <div className='d-flex flex-column gap-1-5r align-i-center-mob'>
          <div>
            <a href="index.html">
              <img src="/assets/images/logo.svg" alt="" />
            </a>
          </div>

          <div>
            <nav>
              <ul className='d-flex align-i-center gap-1-5r font-f-a flex-column-mob'>
                <li className='tr-a-03s-ea'><a href="#" className='color-w'>About</a></li>
                <li className='tr-a-03s-ea'><a href="#" className='color-w'>Careers</a></li>
                <li className='tr-a-03s-ea'><a href="#" className='color-w'>Events</a></li>
                <li className='tr-a-03s-ea'><a href="#" className='color-w'>Products</a></li>
                <li className='tr-a-03s-ea'><a href="#" className='color-w'>Support</a></li>
              </ul>
            </nav>
          </div>
        </div>

        <div className='font-f-a d-flex flex-column gap-1-5r align-i-flex-end'>
          <ul className='d-flex align-i-center gap-1-5r'>
            <li className='tr-a-03s-ea'><a href="#"><img src="/assets/images/icon-facebook.svg" alt="" /></a></li>
            <li className='tr-a-03s-ea'><a href="#"><img src="/assets/images/icon-twitter.svg" alt="" /></a></li>
            <li className='tr-a-03s-ea'><a href="#"><img src="/assets/images/icon-pinterest.svg" alt="" /></a></li>
            <li className='tr-a-03s-ea'><a href="#"><img src="/assets/images/icon-instagram.svg" alt="" /></a></li>
          </ul>

          <p className='color-grey-200'>&copy; 2021 Loopstudios. All rights reserved</p>
        </div>
      </footer>
    </>
  )
}

export default App
