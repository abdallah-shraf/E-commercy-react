import React, {  useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext';
import { assets } from '../assets/Images/assets';
import { useLocation } from 'react-router-dom';

const SearchBar = () => {
    const { search, setSearch, showSearch, setShowSearch } = useContext(ShopContext);

    const location = useLocation();
    const allowedRoutes = ["/colliction", "/shop", "/"];
    const visible = allowedRoutes.includes(location.pathname);

    // const visible = location.pathname.includes("colliction","/") && showSearch;
    if (!visible) return null;
    // const [visibles, setVisibles] = useState(false);
    // const location = useLocation();
    // useEffect(() => {
    //     if (visible ) {
    //       setVisibles(true);
    //     } else {
    //       setVisibles(false);
    //     }
    // },[location])
  return showSearch  ? (
    <div className='border-t border-b bg-gray-50 text-center '>
          <div className='inline-flex items-center justify-center border border-gray-400 px-5 py-2 my-5 mx-3 rounded-full w-3/4 sm:w-1/2'>
              <input type="text" placeholder='Search' className='flex-1 outline-none bg-inherit text-sm' value={search} onChange={(e) => setSearch(e.target.value)} />
              <img src={assets.search_icon} className='w-4' alt="" />
          </div>
          <img src={assets.cross_icon} className='inline w-3 cursor-pointer' onClick={()=>setShowSearch(false)} alt="" />
    </div>
  ):null
}

export default SearchBar
