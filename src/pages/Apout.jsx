import React from 'react'
import Title from '../components/Title';
import { assets } from '../assets/Images/assets'
import NewsLeeterBox from "../components/NewsLeeterBox";

const Apout = () => {
  return (
    <div>
      <div className="text-2xl text-center pt-8 border-t">
        <Title text1={"ABOUT"} text2={"US"} />
      </div>
      <div className="flex my-10 flex-col md:flex-row gap-16 ">
        <img
          src={assets.about_img}
          alt={`about_img`}
          className=" w-full md:max-w-[450px] "
        />
        <div className="flex flex-col justify-center gap-6 md:w-2/4 text-gray-600">
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Non, fugiat
            beatae velit ducimus corporis alias nisi assumenda incidunt vero at
            aliquid mollitia ea, excepturi consequuntur blanditiis perferendis
            fugit reprehenderit vel.
          </p>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Vitae
            aspernatur culpa numquam, autem temporibus libero dicta
            necessitatibus. Expedita, provident rerum exercitationem ab labore
            quisquam, voluptatibus possimus necessitatibus, explicabo at sit.
          </p>
          <b className="text-gray-800">Our Mission</b>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Aspernatur
            pariatur, dolorem ipsam nostrum est velit facilis corrupti
            consequuntur cupiditate. Ipsum voluptatum rerum ducimus molestias,
            ex ratione obcaecati dolorem eum cupiditate.
          </p>
        </div>
      </div>
      <div className="text-xl py-4">
        <Title text1={"WHY"} text2={"CHOOSEUS"} />
      </div>
      <div className="flex flex-col md:flex-row gap-10 mb-20 text-sm">
        <div className="border px-10 sm:py-[15px] md:px-5 flex flex-col gap-5">
          <b>Quality Assurance: </b>
          <p className="text-gray-600">
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Autem
            laborum, voluptas esse ducimus deleniti nostrum recusandae dolor
            voluptatem aperiam vero.
          </p>
        </div>
        <div className="border px-10 md:px-5 md:py-7 sm:py-20 flex flex-col gap-5">
          <b>Convenience:</b>
          <p className="text-gray-600">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. At, libero
            autem! Placeat repellendus animi, adipisci deserunt deleniti
            obcaecati a sapiente.
          </p>
        </div>
        <div className="border px-10 md:px-5 md:py-7 sm:py-20 flex flex-col gap-5">
          <b>Exceptional Customer Service:</b>
          <p className="text-gray-600">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quia eaque
            consequatur nulla error libero tempora at, molestiae ipsam ratione
            impedit?
          </p>
        </div>
      </div>
      <NewsLeeterBox/>  
    </div>
  );
}

export default Apout
