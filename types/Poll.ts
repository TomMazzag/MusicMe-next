import z from "zod";

const pollSelectionTypeEnum = z.enum(['single', 'multiple', 'max_n']);
const pollShowResultsEnum = z.enum(['always', 'after_vote', 'after_close']);

const pollOptionSchema = z.object({
  songId: z.uuidv7('Song ID missing, please select a valid song'),
  position: z.number(),
  name: z.string().optional(),
});

export const createPollSchema = z
  .object({
    title: z.string().min(1, 'Title is required'),
    description: z.string().optional(),
    selectionType: pollSelectionTypeEnum.default('single'),
    maxSelections: z.number().optional(),
    startsAt: z.date().default(new Date()),
    endsAt: z.date().optional(),
    showResults: pollShowResultsEnum.default('always'),
    options: z.array(pollOptionSchema).nonempty('At least one option is required'),
  })
  .refine((data) => !data.endsAt || data.endsAt > data.startsAt, {
    message: 'End date must be after start date',
    path: ['endsAt'],
  });

export type CreatePollValues = z.infer<typeof createPollSchema>;

export type PollSelectionType = z.infer<typeof pollSelectionTypeEnum>;
export type PollShowResults = z.infer<typeof pollShowResultsEnum>;

export interface PollOptionSong {
  id: string;
  name: string;
  imageUrl: string | null;
}

export interface PollOption {
  id: string;
  songId: string;
  position: number;
  song: PollOptionSong;
}

export type PollBallotResults = Record<string, number>;

export type PollCurrentUsersVoteSingle = string;
export type PollCurrentUsersVoteMultiple = string[];
export type PollCurrentUsersVote = PollCurrentUsersVoteSingle | PollCurrentUsersVoteMultiple | null;

export interface Poll {
  id: string;
  title: string;
  description: string | null;
  selectionType: PollSelectionType;
  maxSelections: number | null;
  createdBy: string | null;
  startsAt: string;
  endsAt: string | null;
  createdAt: string;
  showResults: PollShowResults;
  isPublished: boolean;
  options: PollOption[];
  ballotResults: PollBallotResults;
  currentUsersVote: PollCurrentUsersVote;
  userCreatedBy: {
    id: string;
    displayName: string;
    profilePictureUrl: string;
  };
}

export interface GetPollByIdResponse {
  poll: Poll;
}

export interface PollCreator {
  id: string;
  displayName: string;
  profilePictureUrl: string;
}

export interface PollSummary {
  id: string;
  title: string;
  createdAt: string;
  userCreatedBy: PollCreator | null;
}

export interface GetPollsResponse {
  polls: PollSummary[];
}
