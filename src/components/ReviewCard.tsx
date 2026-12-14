import type { CriticReview } from "../types";
import { useState } from "react";
import {
  Card,
  Modal,
  ModalBody,
  ModalHeader,
  Rating,
  RatingStar,
} from "flowbite-react";

interface ReviewCardProps {
  review: CriticReview;
}

export default function ReviewCard({ review }: ReviewCardProps) {
  const [showReview, setShowReview] = useState(false);

  return (
    <>
      <Card className="relative h-48 w-full max-w-sm hover:outline outline-cyan-300">
        <p className="text-6 font-bold tracking-tight text-gray-900 dark:text-white">
          {review.user.name}
        </p>
        <Rating>
          <RatingStar filled={review.rating >= 1} />
          <RatingStar filled={review.rating >= 2} />
          <RatingStar filled={review.rating >= 3} />
          <RatingStar filled={review.rating >= 4} />
          <RatingStar filled={review.rating >= 5} />
        </Rating>
        <p className="text-sm text-gray-700 dark:text-gray-400 line-clamp-3">
          {review.description}
        </p>

        <button
          type="button"
          className="absolute inset-0 cursor-pointer rounded-lg focus-visible:outline-2 focus-visible:outline-cyan-300"
          aria-label={`Read the full review by ${review.user.name}`}
          aria-haspopup="dialog"
          onClick={() => setShowReview(true)}
        />
      </Card>

      <Modal
        dismissible
        show={showReview}
        size="md"
        onClose={() => setShowReview(false)}
      >
        <ModalHeader>
          {review.user.name}
          <Rating>
            <RatingStar filled={review.rating >= 1} />
            <RatingStar filled={review.rating >= 2} />
            <RatingStar filled={review.rating >= 3} />
            <RatingStar filled={review.rating >= 4} />
            <RatingStar filled={review.rating >= 5} />
          </Rating>
        </ModalHeader>
        <ModalBody>
          <p className="whitespace-pre-wrap text-gray-700 dark:text-gray-400">
            {review.description}
          </p>
        </ModalBody>
      </Modal>
    </>
  );
}
