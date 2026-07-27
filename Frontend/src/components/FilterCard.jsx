import React from "react";

const filterData = [
  {
    filterType: "Location",
    array: ["Delhi NCR", "Bangalore", "Hyderabad", "Pune", "Mumbai"],
  },
  {
    filterType: "Industry",
    array: [
      "Frontend Developer",
      "Backend Developer",
      "FullStack Developer",
    ],
  },
  {
    filterType: "Salary",
    array: ["0-40k", "42-1lakh", "1lakh to 5lakh"],
  },
];

const FilterCard = () => {
  return (
    <div className="w-64 p-4 border rounded-lg">
      <h1 className="font-bold text-2xl">Filter Jobs</h1>
      <hr className="my-3" />

      {filterData.map((data, index) => (
        <div key={index} className="mb-6">
          <h2 className="font-semibold text-lg mb-2">
            {data.filterType}
          </h2>

          {data.array.map((item, idx) => (
            <div
              key={idx}
              className="flex items-center gap-2 mb-2"
            >
              <input
                type="checkbox"
                id={`${data.filterType}-${idx}`}
                className="h-4 w-4"
              />

              <label
                htmlFor={`${data.filterType}-${idx}`}
                className="cursor-pointer"
              >
                {item}
              </label>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};

export default FilterCard;