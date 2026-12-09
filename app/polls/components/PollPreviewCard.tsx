import { formatPollDate } from '@MusicMe/lib/date';
import { PollSummary } from '@MusicMe/types/Poll';
import Link from 'next/link';

interface PollPreviewCardProps {
  poll: PollSummary;
}

export function PollPreviewCard({ poll }: PollPreviewCardProps) {
  const createdLabel = formatPollDate(poll.createdAt);

  return (
    <Link
      href={`/polls/${poll.id}`}
      className="block w-full max-w-xl text-left px-5 py-4 bg-base-200 rounded-[20px] hover:opacity-90 transition-opacity"
    >
      <h2 className="font-bold text-lg truncate hover:underline">{poll.title}</h2>

      {poll.userCreatedBy ? (
        <div className="flex items-center gap-3 mt-3 min-w-0">
          <img
            src={poll.userCreatedBy.profilePictureUrl}
            alt=""
            className="h-10 w-10 min-w-10 rounded-full object-cover"
          />
          <div className="min-w-0">
            <p className="truncate">{poll.userCreatedBy.displayName}</p>
            <p className="opacity-60 text-sm">Created {createdLabel}</p>
          </div>
        </div>
      ) : (
        <p className="opacity-60 text-sm mt-3">Created {createdLabel}</p>
      )}
    </Link>
  );
}