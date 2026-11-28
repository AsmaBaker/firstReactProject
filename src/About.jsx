import { FaStar } from 'react-icons/fa';


function About (){

    return(
        <>
        <section className="bg-primary text-light py-20">
            <div className="container flex flex-col justify-center items-center">
                <h2 className=" text-5xl font-bold pb-5">About</h2>
                 <div className="flex items-center justify-center gap-5 text-light text-4xl before:h-1 before:w-20 before:bg-light after:h-1 after:w-20 after:bg-light">
                  <FaStar />
                 </div>
                 <div className="flex gap-1 px-80 py-10">
                    <p>Freelancer is a free bootstrap theme created by Start Bootstrap. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.</p>
                    <p>You can create your own custom avatar for the masthead, change the icon in the dividers, and add your email address to the contact form to make it fully functional!</p>
                 </div>
                 <button className='px-7 py-3 border-2 border-amber-50 rounded-lg'>Free Download!</button>

            </div>
        </section>
        </>
    )
}

export default About