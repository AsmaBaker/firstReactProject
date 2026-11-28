import { FaStar } from 'react-icons/fa';
import './Contact.css';

function Contact (){

    return (
        <>
         <section className="py-20">
            <div className="container">
                <h2 className='text-center text-5xl font-bold text-secondory pb-5'>contact me</h2>
                <div className="flex items-center justify-center gap-5 text-secondory text-4xl before:h-1 before:w-20 before:bg-secondory after:h-1 after:w-20 after:bg-secondory">
                  <FaStar />
                </div>
                <form action="/action_page.php" method="get" className='grid grid-col-1 gap-10 w-[40%] mx-auto pt-20'>
                  <input className='input border-secondory pb-5' placeholder='full name' type="name" id="name" name="name" />
                  <input className='input border-secondory pb-5' placeholder='email address' type="email" id="email" name="email" />
                  <input className='input' placeholder='phone number' type="phone" id="phone" name="phone" />
                  <textarea className='input' placeholder='message' id="message" name="message" rows="4" cols="50"></textarea>

                  <input type="submit" value="send" className='bg-primary text-light me-auto rounded-md px-3 py-2 text-[18px]' />
                </form>
            </div>
         </section>
        </>
    )
}
export default Contact