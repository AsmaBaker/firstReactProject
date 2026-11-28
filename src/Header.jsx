import { FaStar } from 'react-icons/fa';
import avatar from './assets/avatars.svg';

function Header (){

    return (
    <>
    <header>
     <nav className="bg-secondory text-light py-5">
      <div className="container">
        <div className="grid grid-cols-2">
          <h1 className="text-3xl font-bold">Start Bootstrap</h1>
          <ul className="flex ms-auto gap-6 text-2xl">
            <li className="p-3">Portfolio</li>
            <li className="p-3">About</li>
            <li className="p-3">Contact</li>
          </ul>
        </div>
      </div>
     </nav>
     
     <div className="header-content bg-primary text-light flex flex-col items-center justify-center gap-10 pt-30 pb-15">
        <img src={avatar}  className="w-[15%]" alt="" />
        <h2 className='text-7xl font-bold'>Start Bootstrap</h2>
        <div className="flex items-center justify-center gap-5 text-light text-4xl before:h-1 before:w-35 before:bg-light after:h-1 after:w-35 after:bg-light">
          <FaStar />
        </div>
        <p className='text-xl'>Graphic Artist - Web Designer - Illustrator</p>

     </div>
     
     </header>
    </>
    )
}
export default  Header ;