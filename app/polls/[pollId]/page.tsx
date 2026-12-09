import { Navbar } from '@MusicMe/components/Navbar/Navbar';
import { Title } from '@MusicMe/components/Text';
import { formatPollDate } from '@MusicMe/lib/date';
import { getPoll } from '@MusicMe/lib/poll.server';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PollVoteSection } from './components/PollVoteSection';

interface Props {
  params: Promise<{ pollId: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { pollId } = await params;
  const pollResponse = await getPoll(pollId);

  if (!pollResponse) {
    return { title: 'Poll not found' };
  }

  const { poll } = pollResponse;

  return {
    title: poll.title,
    description: poll.description ?? undefined,
  };
}

export default async function PollPage({ params }: Props) {
  const { pollId } = await params;
  const pollResponse = await getPoll(pollId);

  if (!pollResponse) {
    notFound();
  }

  const { poll } = pollResponse;

  return (
    <>
      <Navbar />
      <div className="flex flex-col items-center gap-8 py-8 px-4 bg-base-200 w-[55%] mx-auto rounded-xl mt-16">
        <div className="flex flex-col items-center gap-2 text-center px-4">
          <Title bold>{poll.title}</Title>
          {poll.description && <p className="opacity-60 max-w-xl">{poll.description}</p>}
        </div>

        <PollVoteSection
          pollId={pollId}
          selectionType={poll.selectionType}
          options={poll.options}
          maxSelections={poll.maxSelections}
          ballotResults={poll.ballotResults}
          userCreatedBy={poll.userCreatedBy}
          createdAtLabel={formatPollDate(poll.createdAt)}
          currentUsersVote={poll.currentUsersVote}
        />
      </div>
    </>
  );
}