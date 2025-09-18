import React, { useState } from "react";
import { IoIosArrowDropdown } from "react-icons/io";

// Dummy reviewer names
const reviewerNames = [
  "Ali",
  "Sara",
  "Ahmed",
  "Zara",
  "Usman",
  "Fatima",
  "Bilal",
  "Ayesha",
  "Hassan",
  "Noor",
];
// Dummy comments
const reviewerComments = [
  "Great product!",
  "Loved it!",
  "Value for money.",
  "Highly recommended!",
  "Will buy again.",
  "Not bad.",
  "Amazing quality!",
  "Fast delivery.",
  "Very useful.",
  "Good experience.",
];

const SingleProduct = ({
  images,
  title,
  price,
  category,
  description,
  rating,
}) => {
  const [showReviews, setShowReviews] = useState(false);
  const roundedRating = Math.round(rating?.rate || rating);

  // Generate dummy reviews equal to roundedRating
  const reviews = Array.from({ length: roundedRating }).map((_, i) => ({
    name: reviewerNames[i % reviewerNames.length],
    comment: reviewerComments[i % reviewerComments.length],
  }));

  return (
    <>
      <div className="p-5 shadow-lg rounded-md border border-gray-200 text-center">
        <img src={images[0]} className="w-full" alt="" />
        <h4 className="font-bold text-green-500">{title}</h4>
        <h4 className="text-blue-500 font-bold">${price}</h4>
        <h4 className="text-blue-500">{category}</h4>
        <h4 className="text-blue-500">{description}</h4>

        <h4 className="text-blue-500 flex items-center justify-center gap-2 mb-2">
          {Array.from({ length: roundedRating }).map((_, i) => (
            <span key={i}>⭐</span>
          ))}
          <span className="text-gray-500 text-sm">
            ({roundedRating} reviews)
          </span>
          <button
            onClick={() => setShowReviews((prev) => !prev)}
            className="ml-2 focus:outline-none"
            title="Show/Hide Reviews"
          >
            <IoIosArrowDropdown
              className={`inline transition-transform duration-300 ${
                showReviews ? "rotate-180" : ""
              }`}
              size={22}
            />
          </button>
        </h4>

        {/* Show reviews with person name only when showReviews is true */}
        {showReviews && (
          <div className="text-left mt-2">
            {reviews.map((review, i) => (
              <div key={i} className="mb-1 border-b pb-1">
                <span className="font-semibold text-green-700">
                  {review.name}:
                </span>{" "}
                <span className="text-gray-700">{review.comment}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default SingleProduct;
