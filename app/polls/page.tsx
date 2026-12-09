import { Show, SignInButton } from '@clerk/nextjs';
import { Button } from '@MusicMe/components/Buttons';
import { Navbar } from '@MusicMe/components/Navbar/Navbar';
import { Title } from '@MusicMe/components/Text';
import { getPolls } from '@MusicMe/lib/poll.server';
import { Metadata } from 'next';
import Link from 'next/link';
import { PollPreviewCard } from './components/PollPreviewCard';

export const metadata: Metadata = {
  title: 'Zenekio | Polls',
  description: 'Discover platform and community created polls. Vote for your favorite tracks, artists or genres!',
};

export default async function PollPage() {
  const { polls } = await getPolls(5);

  return (
    <>
      <Navbar />
      <div className="flex flex-col items-center gap-8 py-8 px-4 relative w-full">
        <Title bold>All Polls</Title>

        <div className="absolute top-4 right-4">
          <Show when="signed-out">
            <SignInButton forceRedirectUrl="/post-auth" mode="modal">
              <Button>Create Poll</Button>
            </SignInButton>
          </Show>
          <Show when="signed-in">
            <Link href="/polls/create">
              <Button>Create Poll</Button>
            </Link>
          </Show>
        </div>

        <div className="flex flex-col items-center gap-4 w-full max-w-xl">
          {polls.length === 0 ? (
            <p className="opacity-60">No polls yet. Be the first to create one!</p>
          ) : (
            polls.map((poll) => <PollPreviewCard key={poll.id} poll={poll} />)
          )}
        </div>
      </div>
    </>
  );
}