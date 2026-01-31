import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from "../context/ShopContext";
import { assets } from '../assets/Images/assets';
import Title from '../components/Title';
import ProductItems from '../components/ProductItems';
const Colliction = () => {
  const { products,  search, showSearch, } = useContext(ShopContext);
  const [showFilter, setShowFilter] = useState(false);
  const [filterProducts, setFilterProducts] = useState([]);

  // filter
  const [category, setCategory] = useState([]);
  const [subCategroy, setSubCategroy] = useState([]);
  const [sortType, setSortType] = useState("relavent");
  const toggleCategory = (e) => {
    
    if (category.includes(e.target.value)) {
      setCategory((prev) => prev.filter((item) => item !== e.target.value));
    } else {
      setCategory((prev) => [...prev, e.target.value]);
    }
  };
  const toggleSubCategroy = (e) => {
    if (subCategroy.includes(e.target.value)) {
      setSubCategroy((prev) => prev.filter((item) => item != e.target.value));
    } else {
      setSubCategroy((prev) => [...prev, e.target.value]);
    }
  };



  const applyFilterAndSort = () => {
    let productsCopy = [...products];

    // FILTER BY SEARCH
    productsCopy=searchF(productsCopy);
    productsCopy = Category(productsCopy);
    // FILTER BY SUB CATEGORY

    productsCopy = SubCategory(productsCopy);
    // SORT
    sortProducts(productsCopy);

    setFilterProducts(productsCopy);
  };
  const searchF = (productsCopy) => {
    if (showSearch && search) {
      productsCopy =productsCopy.filter(item => item.name.toLowerCase().includes(search.toLowerCase()))
    }
    return productsCopy;
  }
  const Category = (productsCopy) => {
    if (category.length > 0) {
      productsCopy = productsCopy.filter((item) =>
        category.includes(item.category),
      );
      
    }
    return productsCopy;
  };
  // FILTER BY SUB CATEGORY

  const SubCategory = (productsCopy) => {
    if (subCategroy.length > 0) {
      productsCopy = productsCopy.filter((item) =>
        subCategroy.includes(item.subCategory),
      );
    }
    return productsCopy;
  };
  // SORT

  const sortProducts = (productsCopy) => {
    if (sortType === "low-high") {
      productsCopy.sort((a, b) => a.price - b.price);
    } else if (sortType === "high-low") {
      productsCopy.sort((a, b) => b.price - a.price);
    }
  };

  useEffect(() => {
    applyFilterAndSort();
  }, [products, category, subCategroy, sortType,search ,showSearch]);

  // useEffect(() => {
  //   setFilterProducts(products)
  // }, []);
  // useEffect(() => {
  //   sortProduct()
  // },[sortType])

  //   useEffect(() => {
  //     apllyFilter();
  //     console.log(category ,subCategroy);
  //   },[category, subCategroy])

  return (
    <div className="flex flex-col sm:flex-row gap-1 sm:gap-10 pt-10 border-t">
      {/* Filter Options */}
      <div className="min-w-60">
        <p
          className="my-2 text-xl flex items-center cursor-pointer gap-2"
          onClick={() => setShowFilter(!showFilter)}
        >
          FILTERS
          <img
            src={assets.dropdown_icon}
            className={`h-3 sm:hidden ${showFilter ? "rotate-90" : ""}`}
            alt=""
          />
        </p>
        {/* Category Filter */}
        <div
          className={`border border-gray-300 pl-5 py-3 mt-6 ${showFilter ? "" : "hidden"} sm:block`}
        >
          <p className="mb-3 text-sm font-medium">CATEGRTES</p>
          <div className="flex flex-col gap-2 text-sm font-light text-gray-700">
            <p className="flex gap-2">
              <input
                type="checkbox"
                className="w-3"
                value={"Men"}
                onChange={toggleCategory}
              />
              Men
            </p>
            <p className="flex gap-2">
              <input
                type="checkbox"
                className="w-3"
                value={"Women"}
                onChange={toggleCategory}
              />
              Women
            </p>
            <p className="flex gap-2">
              <input
                type="checkbox"
                className="w-3"
                value={"Kids"}
                onChange={toggleCategory}
              />
              Kids
            </p>
          </div>
        </div>
        {/* SubCategroy Filter */}
        <div
          className={`border border-gray-300 pl-5 py-3 mt-6 ${showFilter ? "" : "hidden"} sm:block`}
        >
          <p className="mb-3 text-sm font-medium">TYPE</p>
          <div className="flex flex-col gap-2 text-sm font-light text-gray-700">
            <p className="flex gap-2">
              <input
                type="checkbox"
                className="w-3"
                value={"Topwear"}
                onChange={toggleSubCategroy}
              />
              Topwear
            </p>
            <p className="flex gap-2">
              <input
                type="checkbox"
                className="w-3"
                value={"Bottomwear"}
                onChange={toggleSubCategroy}
              />
              Bottomwear
            </p>
            <p className="flex gap-2">
              <input
                type="checkbox"
                className="w-3"
                value={"Winterwear"}
                onChange={toggleSubCategroy}
              />
              Winterwear
            </p>
          </div>
        </div>
      </div>

      {/* Right Side */}
      <div className="flex-1">
        <div className="flex justify-between text-base sm:text-2xl mb-4">
          <Title text1={"ALL"} text2={" COLLICTIONS"} />

          {/* Product Sort */}
          <select
            className="border-2 border-gray-300 text-sm px-2"
            onChange={(e) => setSortType(e.target.value)}
          >
            <option value="relavent">Sort by: Relavent </option>
            <option value="low-high">Sort by: Low To High</option>
            <option value="high-low">Sort by: High To Low </option>
          </select>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 gap-y-6">
          {filterProducts.map((item, index) => (
            <ProductItems
              key={index}
              id={item._id}
              name={item.name}
              image={item.image}
              price={item.price}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Colliction
