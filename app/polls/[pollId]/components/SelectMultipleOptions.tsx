'use client';

import { PollOption } from '@MusicMe/types/Poll';
import { useState } from 'react';

interface Props {
  options: PollOption[];
  maxSelections: number | null;
}

export default function SelectMultipleOptions({ options, maxSelections }: Props) {
  const [selectedOptions, _setSelectedOptions] = useState<PollOption[]>([]);

//   const handleSelectOption = (option: PollOption) => {
//     setSelectedOptions([...selectedOptions, option]);
//   };

  const hasMaxSelections = maxSelections && selectedOptions.length >= maxSelections;

//   const handleDeselectOption = (option: PollOption) => {
//     setSelectedOptions(selectedOptions.filter((o) => o.id !== option.id));
//   };

  return (
    <>
      <ul className="flex flex-col gap-3 w-full max-w-xl">
        {options.map((option) => (
          <li key={option.id} className="card bg-base-200 border border-base-300 p-4 flex flex-row items-center gap-4">
            {option.song.imageUrl && (
              <img src={option.song.imageUrl} alt={`${option.song.name} cover art`} className="h-16 w-16 rounded" />
            )}
            <p className="font-medium">{option.song.name}</p>
          </li>
        ))}
      </ul>
      {hasMaxSelections && <p className="text-sm text-gray-500">You have reached the maximum number of selections.</p>}
    </>
  );
}
