'use client';

import { PollBallotResults, PollOption } from '@MusicMe/types/Poll';
import clsx from 'clsx';
import { useMemo, useState } from 'react';

interface Props {
  pollId: string;
  options: PollOption[];
  ballotResults: PollBallotResults;
}

export default function SelectSingleOption({ pollId, options, ballotResults }: Props) {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [voteCounts, setVoteCounts] = useState<Record<string, number>>(ballotResults);


  const totalVotes = useMemo(() => Object.values(voteCounts).reduce((sum, n) => sum + n, 0), [voteCounts]);

  const showResults = selectedOption !== null;

  const handleSelectOption = async (option: PollOption) => {
    const response = await fetch(`/api/polls/${pollId}/vote`, {
      method: 'POST',
      body: JSON.stringify({ optionId: option.id }),
    });
    if (!response.ok) {
      return;
    }
    setSelectedOption(option.id);
    setVoteCounts((prev) => ({
      ...prev,
      [option.id]: Number(prev[option.id] ?? 0) + 1,
    }));
  };

  return (
    <ul className="flex flex-col gap-4 w-full max-w-xl">
      {options.map((option) => {
        const votes = Number(voteCounts[option.id] ?? 0);
        const votePercent = totalVotes > 0 ? (votes / totalVotes) * 100 : 0;
        const isSelected = selectedOption === option.id;
        const isDimmed = showResults && !isSelected;

        return (
          <li
            key={option.id}
            className={clsx(
              'relative overflow-hidden rounded-2xl border border-base-300 p-4 cursor-pointer transition-opacity duration-300 bg-base-100',
              isDimmed && 'opacity-35',
            )}
            onClick={() => handleSelectOption(option)}
          >
            <div
              className="absolute inset-y-0 left-0 bg-accent transition-[width] duration-500 ease-out delay-100"
              style={{ width: showResults ? `${votePercent}%` : '0%' }}
              aria-hidden
            />

            <div className="relative z-10 flex flex-row items-center gap-4">
              {option.song.imageUrl && (
                <img src={option.song.imageUrl} alt={`${option.song.name} cover art`} className="h-16 w-16 rounded" />
              )}
              <p className="font-medium flex-1 min-w-0 text-base-content">{option.song.name}</p>
              {showResults && (
                <p className="text-sm text-base-content opacity-80 shrink-0">
                  {votes} ({Math.round(votePercent)}%)
                </p>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
