'use client';

import { Poll } from '@MusicMe/types/Poll';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheckToSlot, faEye } from '@fortawesome/free-solid-svg-icons';

interface PollDetailStatsProps {
  totalVotes: number;
  totalViews: number;
  userCreatedBy: Poll['userCreatedBy'];
  createdAtLabel: string;
}

export function PollDetailStats({ totalVotes, totalViews, userCreatedBy, createdAtLabel }: PollDetailStatsProps) {
  return (
    <div className="flex flex-row gap-8 items-center">
      <div className="flex items-center gap-2 grow h-4">
        <FontAwesomeIcon icon={faCheckToSlot} className="w-4" />
        <p>Total Votes: {totalVotes}</p>
      </div>
      <div className="flex items-center gap-2 grow h-4">
        <FontAwesomeIcon icon={faEye} className="w-4" />
        <p>Total Views: {totalViews}</p>
      </div>
      <a href={`/user/${userCreatedBy.id}`}>
        <div className="flex flex-row gap-2 items-center">
          <img src={userCreatedBy.profilePictureUrl} alt="" className="w-10 h-10 object-cover rounded-[50%]" />
          <div>
            <p className="hover:underline">{userCreatedBy.displayName}</p>
            <p className="opacity-60 text-sm">Created {createdAtLabel}</p>
          </div>
        </div>
      </a>
    </div>
  );
}