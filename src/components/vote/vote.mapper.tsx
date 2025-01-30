import { isMultipleVote, type MultipleVote, type Vote } from '@firebase/firestore/dto';

export const mapVoteToArray = (vote: Vote | MultipleVote): Vote[] => {
  if (isMultipleVote(vote)) {
    const voteArray: Vote[] = [{}, {}];
    if ('draw_name_1' in vote) {
      voteArray[0].draw_name = vote.draw_name_1;
    }
    if ('nickname_1' in vote) {
      voteArray[0].nickname = vote.nickname_1;
    }
    if ('actual_1' in vote) {
      voteArray[0].actual = vote.actual_1;
    }
    if ('draw_name_2' in vote) {
      voteArray[1].draw_name = vote.draw_name_2;
    }
    if ('nickname_2' in vote) {
      voteArray[1].nickname = vote.nickname_2;
    }
    if ('actual_2' in vote) {
      voteArray[1].actual = vote.actual_2;
    }
    return voteArray;
  }

  return [vote];
};
