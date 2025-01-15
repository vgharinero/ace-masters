import { get } from '@firebase/firestore/server';
import { Votes } from '@fragments/votes';

export const ResultsSection = async ({ tid, uid, year }: { tid: string; uid: string; year: number }) => {
  const votes = await get(`users/${uid}/votes/${year}/tour`, tid);

  return <Votes tid={tid} year={year} uid={uid} votes={votes} />;
};
