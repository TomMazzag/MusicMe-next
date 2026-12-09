'use client';

import { useAuth, useClerk } from '@clerk/nextjs';
import { PollBallotResults, PollCurrentUsersVoteSingle, PollOption } from '@MusicMe/types/Poll';
import clsx from 'clsx';
import { useState } from 'react';

interface Props {
  pollId: string;
  options: PollOption[];
  ballotResults: PollBallotResults;
  totalVotes: number;
  onVoteCast: (isFirstVote: boolean) => void;
  currentUsersVote: PollCurrentUsersVoteSingle | null;
}

function ballotResultsToCounts(ballotResults: PollBallotResults, options: PollOption[]) {
  return Object.fromEntries(
    options.map((option) => [option.id, Number(ballotResults[option.id] ?? 0)]),
  ) as Record<string, number>;
}

export default function SelectSingleOption({ pollId, options, ballotResults, totalVotes, onVoteCast, currentUsersVote }: Props) {
  const [userVoteOptionId, setUserVoteOptionId] = useState<string | null>(currentUsersVote);
  const [voteCounts, setVoteCounts] = useState<Record<string, number>>(() =>
    ballotResultsToCounts(ballotResults, options),
  );
  const { isSignedIn } = useAuth();
  const { openSignIn } = useClerk();

  const showResults = userVoteOptionId !== null;

  const handleSelectOption = async (option: PollOption) => {
    if (!isSignedIn) {
      openSignIn({ forceRedirectUrl: '/post-auth' });
      return;
    }

    const previousVote = userVoteOptionId;

    const response = await fetch(`/api/polls/${pollId}/vote`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ optionId: option.id }),
    });
    if (!response.ok) {
      return;
    }

    if (previousVote !== option.id) {
      setVoteCounts((prev) => {
        const next = { ...prev };
        if (previousVote != null) {
          next[previousVote] = Math.max(0, Number(next[previousVote] ?? 0) - 1);
        }
        next[option.id] = Number(next[option.id] ?? 0) + 1;
        return next;
      });
    }

    setUserVoteOptionId(option.id);
    onVoteCast(previousVote === null);
  };

  return (
    <ul className="flex flex-col gap-4 w-full max-w-xl">
      {options.map((option) => {
        const votes = Number(voteCounts[option.id] ?? 0);
        const votePercent = totalVotes > 0 ? (votes / totalVotes) * 100 : 0;
        const isSelected = userVoteOptionId === option.id;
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