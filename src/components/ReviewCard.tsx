import { Button, Card } from "flowbite-react";
import type { CriticReview } from "../types";
import { Rating, RatingStar } from "flowbite-react";

interface ReviewCardProps {
  review: CriticReview;
}

export default function ReviewCard({ review }: ReviewCardProps) {
  return (
    <Card className="max-w-sm">
      <h5 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
        {review.user.name}
      </h5>
      <Rating>
        <RatingStar filled={review.rating >= 1} />
        <RatingStar filled={review.rating >= 2} />
        <RatingStar filled={review.rating >= 3} />
        <RatingStar filled={review.rating >= 4} />
        <RatingStar filled={review.rating >= 5} />
      </Rating>
      <p className="font-normal text-gray-700 dark:text-gray-400">
        {review.description}
      </p>

      {/* WIP, if the review is long i will only display the first couple sentences, 
       then make the card expand when button is clicked to reveal the entire review 
       */}
      <Button>
        Read more
        <svg
          className="-mr-1 ml-2 h-4 w-4"
          fill="currentColor"
          viewBox="0 0 20 20"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
            clipRule="evenodd"
          />
        </svg>
      </Button>
    </Card>
  );
}
