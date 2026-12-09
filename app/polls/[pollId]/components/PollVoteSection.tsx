'use client';

import { Poll, PollBallotResults, PollCurrentUsersVote, PollOption } from '@MusicMe/types/Poll';
import { useMemo, useState } from 'react';
import { PollDetailStats } from './PollDetailStats';
import SelectMultipleOptions from './SelectMultipleOptions';
import SelectSingleOption from './SelectSingleOption';

function sumBallotResults(ballotResults: PollBallotResults, options: PollOption[]): number {
  return options.reduce((sum, option) => sum + Number(ballotResults[option.id] ?? 0), 0);
}

interface PollVoteSectionProps {
  pollId: string;
  selectionType: Poll['selectionType'];
  options: PollOption[];
  maxSelections: number | null;
  ballotResults: PollBallotResults;
  userCreatedBy: Poll['userCreatedBy'];
  createdAtLabel: string;
  totalViews?: number;
  currentUsersVote: PollCurrentUsersVote;
}

export function PollVoteSection({
  pollId,
  selectionType,
  options,
  maxSelections,
  ballotResults,
  userCreatedBy,
  createdAtLabel,
  totalViews = 20,
  currentUsersVote,
}: PollVoteSectionProps) {
  const initialTotalVotes = useMemo(() => sumBallotResults(ballotResults, options), [ballotResults, options]);
  const [totalVotes, setTotalVotes] = useState(initialTotalVotes);

  const handleVoteCast = (isFirstVote: boolean) => {
    if (isFirstVote) {
      setTotalVotes((prev) => prev + 1);
    }
  };

  return (
    <>
      {selectionType === 'single' ? (
        <SelectSingleOption
          pollId={pollId}
          options={options}
          ballotResults={ballotResults}
          totalVotes={totalVotes}
          onVoteCast={handleVoteCast}
          currentUsersVote={typeof currentUsersVote === 'string' ? currentUsersVote : null}
        />
      ) : (
        <SelectMultipleOptions options={options} maxSelections={maxSelections} />
      )}

      <PollDetailStats
        totalVotes={totalVotes}
        totalViews={totalViews}
        userCreatedBy={userCreatedBy}
        createdAtLabel={createdAtLabel}
      />
    </>
  );
}