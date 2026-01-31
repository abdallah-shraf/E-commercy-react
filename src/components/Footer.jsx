import React from 'react'
import { assets } from '../assets/Images/assets'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <div>
      <div className="flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm">
        <div>
          <img src={assets.logo} className="mb-5 w-32" alt="" />
          <p className="w-full md:w-2/3 text-gray-600">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ab amet
            tempora omnis praesentium adipisci eum, ea totam perferendis
            quibusdam asperiores dolores minus excepturi, voluptatibus fugit
            saepe. Pariatur ullam quibusdam labore!
          </p>
        </div>
        <div>
          <p className="text-xl font-medium mb-5">COMPANY</p>
          <ul className="flex flex-col gap-1 text-gray-600">
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/apout">About us</Link>
            </li>
            <li>Delivery</li>
            <li>Privacy policy</li>
          </ul>
        </div>
        <div>
          <p className="text-xl font-medium mb-5">GET INTOUCH</p>
          <ul className="flex flex-col gap-1 text-gray-600">
            <li>(+20) 01117630598</li>
                      <li>abdallahashraf31@yaho.com</li>
                     
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Footer
