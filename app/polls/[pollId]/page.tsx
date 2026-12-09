import { Navbar } from '@MusicMe/components/Navbar/Navbar';
import { Title } from '@MusicMe/components/Text';
import { getPoll } from '@MusicMe/lib/poll.server';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import SelectSingleOption from './components/SelectSingleOption';
import SelectMultipleOptions from './components/SelectMultipleOptions';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheckToSlot, faEye } from '@fortawesome/free-solid-svg-icons';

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
  const totalVotes = Object.values(poll.ballotResults).reduce((sum, n) => sum + n, 0);

  return (
    <>
      <Navbar />
      <div className="flex flex-col items-center gap-8 py-8 px-4 bg-base-200 w-[55%] mx-auto rounded-xl mt-16">
        <div className="flex flex-col items-center gap-2 text-center px-4">
          <Title bold>{poll.title}</Title>
          {poll.description && <p className="opacity-60 max-w-xl">{poll.description}</p>}
        </div>

        {poll.selectionType === 'single' ? (
          <SelectSingleOption pollId={pollId} options={poll.options} ballotResults={poll.ballotResults} />
        ) : (
          <SelectMultipleOptions options={poll.options} maxSelections={poll.maxSelections} />
        )}

        <div className="flex flex-row gap-8 items-center">
          <div className="flex items-center gap-2 grow h-4">
            <FontAwesomeIcon icon={faCheckToSlot} className="w-4" />
            <p>Total Votes: {totalVotes}</p>
          </div>
          <div className="flex items-center gap-2 grow h-4">
            <FontAwesomeIcon icon={faEye} className="w-4" />
            <p>Total Views: 20</p>
          </div>
          <a href={`/user/${poll.userCreatedBy.id}`}>
            <div className="flex flex-row gap-2 items-center">
              <img src={poll.userCreatedBy.profilePictureUrl} alt="" className="w-10 h-10 object-cover rounded-[50%]" />
              <div>
                <p className="hover:underline">{poll.userCreatedBy.displayName}</p>
                <p className="opacity-60 text-sm">Created {new Date(poll.createdAt).toLocaleDateString()}</p>
              </div>
            </div>
          </a>
        </div>
      </div>
    </>
  );
}
