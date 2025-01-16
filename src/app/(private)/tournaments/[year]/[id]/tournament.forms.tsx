'use client';

import { voteTournament } from '@actions/user';
import { voteTournamentSchema } from '@actions/user/schema';
import { Typography } from '@components/typography';
import type { TournamentPlayer } from '@firebase/firestore/dto';
import { Form, FormWrapper } from '@fragments/form';
import { Slides } from '@fragments/slides';
import Image from 'next/image';
import type { ReactNode } from 'react';

export const VoteForm = ({
  tid,
  year,
  title,
  subtitle,
  players,
}: {
  tid: string;
  year: number;
  title: string;
  subtitle: ReactNode;
  players: TournamentPlayer[];
}) => {
  const bindedVoteTournament = voteTournament.bind(null, tid, year);
  const options = players.map((player) => ({
    option: (
      <div className="w-full flex justify-between items-center">
        <Typography variant="label" size="L">
          {player.draw_name}
        </Typography>
        <Image
          src={player.flag}
          width="0"
          height="0"
          sizes="100vw"
          className="w-auto h-layout-03 rounded-sm shadow-md"
          alt={`${player} country flag`}
          priority
        />
      </div>
    ),
    value: player.draw_name,
  }));

  return (
    <FormWrapper title={title} subtitle={subtitle}>
      <Form
        action={bindedVoteTournament}
        schema={voteTournamentSchema}
        inputs={[
          { name: 'winnerDrawName', label: '¿Quién será el ganador?', options },
          { name: 'winnerNickname', label: '', placeholder: '' },
          { name: 'finalistDrawName', label: '¿Quién será el finalista?', options },
          { name: 'finalistNickname', label: '', placeholder: '' },
          { name: 'semifinalistADrawName', label: '', placeholder: '' },
          { name: 'semifinalistANickname', label: '', placeholder: '' },
          { name: 'semifinalistBDrawName', label: '', placeholder: '' },
          { name: 'semifinalistBNickname', label: '', placeholder: '' },
        ]}
        render={({
          winnerDrawName,
          winnerNickname,
          finalistDrawName,
          finalistNickname,
          semifinalistADrawName,
          semifinalistANickname,
          semifinalistBDrawName,
          semifinalistBNickname,
        }) => <Slides slides={[winnerDrawName, finalistDrawName]} />}
      />
    </FormWrapper>
  );
};
