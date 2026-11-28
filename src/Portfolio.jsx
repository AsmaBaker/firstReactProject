import { FaStar } from 'react-icons/fa';
import cabin from './assets/cabin.png';
import cake from './assets/cake.png';
import circus from './assets/circus.png';
import game from './assets/game.png';
import safe from './assets/safe.png';
import submarine from './assets/submarine.png';

function Portfolio (){

    return(
        <>
        <div className="portfolio py-20">
            <div className="container">
                <h2 className='text-center text-5xl font-bold text-secondory pb-5'>Portfolio</h2>
                 <div className="flex items-center justify-center gap-5 text-secondory text-4xl before:h-1 before:w-20 before:bg-secondory after:h-1 after:w-20 after:bg-secondory">
                  <FaStar />
                </div>
                <div className="grid grid-cols-3 gap-8 mt-10 px-45">
                    <img className='rounded-lg' src={cabin} alt="" />
                    <img className='rounded-lg' src={cake} alt="" />
                    <img className='rounded-lg' src={circus} alt="" />
                    <img className='rounded-lg' src={game} alt="" />
                    <img className='rounded-lg' src={safe} alt="" />
                    <img className='rounded-lg' src={submarine} alt="" />
                </div>
            </div>
        </div>
        </>
    )
}
export default Portfolio