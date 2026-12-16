"use client";

import { Movie } from "@/typings";
import Image from "next/image";
import { useModalStore } from "../store/modalStore";

interface Props {
  movie: Movie;
}

function Thumbnail({ movie }: Props) {
  const openModal = useModalStore((s) => s.open);

  return (
    <div
      onClick={() => openModal(movie)}
      className="relative h-28 min-w-[180px] cursor-pointer transition duration-200 ease-out md:h-36 md:min-w-[260px] md:hover:scale-105 group/thumbnail relative overflow-hidden"
    >
      <Image
        src={`https://image.tmdb.org/t/p/w500${movie.backdrop_path || movie.poster_path}`}
        alt={`${movie.title || movie.name || "Movie"} thumbnail`}
        className="rounded-sm object-cover md:rounded"
        fill
        sizes="(max-width: 768px) 180px, 260px"
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent px-3 pb-3 pt-8 opacity-0 transition-opacity duration-300 group-hover/thumbnail:opacity-100">
        <h3 className="truncate text-sm font-semibold text-white">
          {movie.title || movie.name || movie.original_name}
        </h3>
      </div>
    </div>
  );
}

export default Thumbnail;
