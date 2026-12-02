import { PollOption } from '@MusicMe/types/Poll';

interface Props {
  options: PollOption[];
}

export default function SelectSingleOption({ options }: Props) { 
  return (
    <ul className="flex flex-col gap-4 w-full max-w-xl">
      {options.map((option) => (
        <li key={option.id} className="card bg-base-100 border border-base-300 p-4 flex flex-row items-center gap-4">
          <input type="radio" name="option" id={option.id} />
          {option.song.imageUrl && (
            <img src={option.song.imageUrl} alt={`${option.song.name} cover art`} className="h-16 w-16 rounded" />
          )}
          <p className="font-medium">{option.song.name}</p>
        </li>
      ))}
    </ul>
  );
}
