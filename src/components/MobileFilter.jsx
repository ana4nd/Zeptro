import React, { useContext } from "react";
import { FaFilter } from "react-icons/fa";
import { DataContext } from "../ContextApi/ContextApi";

const MobileFilter = ({
  openFilter,
  setOpenFilter,
  search,
  setSearch,
  category,
  setCategory,
  brand,
  setBrand,
  priceRange,
  setPriceRange,
  handleCategoryChange,
  handleBrandChange,
}) => {
    const { categoryOnlyData, brandOnlyData } = useContext(DataContext);

  return (
    <>
      <div className="bg-gray-100 flex justify-between items-center md:hidden px-4 py-2 mt-5">
        <h1 className="font-semibold text-xl">Filters</h1>
        <FaFilter
          onClick={() => setOpenFilter(!openFilter)}
          className="text-gray-800"
        />
      </div>
      {openFilter ? (
        <div className="bg-gray-100 p-2 md:hidden">
          <input
            onChange={(e) => setSearch(e.target.value)}
            type="text"
            placeholder="Search..."
            className="bg-white p-2 rounded-md border-gray-400 border-2"
          />

          {/* Category only data */}

          <h1 className="mt-5 font-semibold text-xl">Category</h1>
          <div className="flex flex-col gap-2 mt-3">
            {categoryOnlyData?.map((item, index) => (
              <div className="flex gap-2 items-center" key={index}>
                <input
                  type="checkbox"
                  name={item}
                  checked={category === item}
                  value={item}
                  onChange={handleCategoryChange}
                />
                <button className="cursor-pointer uppercase">{item}</button>
              </div>
            ))}
          </div>
          {/* Brand Only Data */}

          <h1 className="mt-5 font-semibold text-xl mb-3">Brand</h1>
          <select
            className="bg-white w-full p-2 border-gray-200 border-2 rounded-md"
            value={brand}
            onChange={handleBrandChange}
          >
            {brandOnlyData?.map((item, index) => (
              <option className="uppercase" key={index} value={item}>
                {item}
              </option>
            ))}
          </select>

          {/* Price Range */}
          <h1 className="mt-5 font-semibold text-xl mb-3">Price Range</h1>
          <div className="flex flex-col gap-2">
            <label htmlFor="">
              Price Range: ${priceRange[0]} - ${priceRange[1]}
            </label>
            <input
              type="range"
              min="0"
              max="5000"
              step="50"
              value={priceRange[1]}
              onChange={(e) =>
                setPriceRange([priceRange[0], Number(e.target.value)])
              }
            />
          </div>

          <button
            onClick={() => {
              setSearch("");
              setCategory("All");
              setBrand("All");
              setPriceRange([0, 5000])
              setOpenFilter(false);
            }}
            className="bg-red-500 text-white rounded-md px-3 py-2 mt-5 cursor-pointerm"
          >
            Reset Filter
          </button>
        </div>
      ) : null}
    </>
  );
};

export default MobileFilter;
