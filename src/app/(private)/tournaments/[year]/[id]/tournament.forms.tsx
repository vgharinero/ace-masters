'use client';

import { voteTournament } from '@actions/user';
import { voteTournamentSchema } from '@actions/user/schema';
import { Button } from '@components/button';
import { Typography } from '@components/typography';
import type { TournamentPlayer } from '@firebase/firestore/dto';
import { Form, FormWrapper } from '@fragments/form';
import { WithModal } from '@fragments/modal';
import { Slides } from '@fragments/slides';
import clsx from 'clsx';
import { useState, type ReactNode } from 'react';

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
  const [index, setIndex] = useState(0);
  
  const bindedVoteTournament = voteTournament.bind(null, tid, year);
  const options = players.map((player) => ({
    option: (
      <div className="w-full flex justify-between items-center">
        <Typography variant="label" size="L">
          {player.draw_name}
        </Typography>
        <svg className="w-layout-06 h-layout-04 rounded-s shadow-md overflow-hidden">
          <use href={`/flags.svg#flag-${player.flag}`} />
        </svg>
      </div>
    ),
    value: player.draw_name,
  }));

  const getPlayerFlag = (draw_name?: string) => players.find((p) => p.draw_name === draw_name)?.flag;

  return (
    <FormWrapper title={title} subtitle={subtitle}>
      <Form
        action={bindedVoteTournament}
        schema={voteTournamentSchema}
        inputs={[
          { name: 'winnerDrawName', label: '¿Quién será el ganador?', options },
          { name: 'winnerNickname', label: 'Ponle un apodo', placeholder: 'Apodo del ganador' },
          { name: 'finalistDrawName', label: '¿Quién será el finalista?', options },
          { name: 'finalistNickname', label: 'Ponle un apodo', placeholder: 'Apodo del finalista' },
          { name: 'semifinalistADrawName', label: '¿Quién será uno de los semifinalistas?', placeholder: '', options },
          { name: 'semifinalistANickname', label: 'Ponle un apodo', placeholder: 'Apodo del primer semifinalista' },
          { name: 'semifinalistBDrawName', label: '¿Quién será el otro semifinalista?', placeholder: '', options },
          { name: 'semifinalistBNickname', label: 'Ponle un apodo', placeholder: 'Apodo del segundo semifinalista' },
        ]}
        render={(
          {
            winnerDrawName,
            winnerNickname,
            finalistDrawName,
            finalistNickname,
            semifinalistADrawName,
            semifinalistANickname,
            semifinalistBDrawName,
            semifinalistBNickname,
          },
          values,
        ) => {

          return (
            <WithModal
              position={['bottom-0']}
              animated="bottom_top"
              content={(hideModal) => (
                <div className="w-dvw bg-background-base flex flex-col gap-layout-04 p-layout-05 rounded-t-l">
                  <Typography variant="title" size="S">
                    ¿Cómo quieres nombrarle?
                  </Typography>
                  <div className="w-full flex justify-between items-center px-layout-04 py-layout-03 border-width-m border-low rounded-m">
                    <Typography variant="label" size="L">
                      <div className={clsx(index !== 0 && 'hidden')}>{values?.winnerDrawName}</div>
                      <div className={clsx(index !== 1 && 'hidden')}>{values?.finalistDrawName}</div>
                      <div className={clsx(index !== 2 && 'hidden')}>{values?.semifinalistADrawName}</div>
                      <div className={clsx(index !== 2 && 'hidden')}>{values?.semifinalistBDrawName}</div>
                    </Typography>
                    <svg className="w-layout-06 h-layout-04 rounded-s shadow-md overflow-hidden">
                      <use className={clsx(index !== 0 && 'hidden')} href={`/flags.svg#flag-${getPlayerFlag(values?.winnerDrawName)}`} />
                      <use className={clsx(index !== 1 && 'hidden')} href={`/flags.svg#flag-${getPlayerFlag(values?.finalistDrawName)}`} />
                      <use className={clsx(index !== 2 && 'hidden')} href={`/flags.svg#flag-${getPlayerFlag(values?.semifinalistADrawName)}`} />
                      <use className={clsx(index !== 2 && 'hidden')} href={`/flags.svg#flag-${getPlayerFlag(values?.semifinalistBDrawName)}`} />
                    </svg>
                  </div>
                  <div className={clsx(index !== 0 && 'hidden')}>{winnerNickname}</div>
                  <div className={clsx(index !== 1 && 'hidden')}>{finalistNickname}</div>
                  <div className={clsx(index !== 2 && 'hidden')}>{semifinalistANickname}</div>
                  <div className={clsx(index !== 2 && 'hidden')}>{semifinalistBNickname}</div>
                  <div className="flex flex-col w-full gap-layout-02">
                    <Button
                      label="Continuar"
                      width="fill"
                      onClick={() => {
                        hideModal();
                        setIndex((index) => index + 1);
                      }}
                    />
                    <Button
                      label="Paso mazo"
                      variant="secondary"
                      width="fill"
                      onClick={() => {
                        hideModal();
                        setIndex((index) => index + 1);
                      }}
                    />
                  </div>
                </div>
              )}
            >
              <Slides slides={[winnerDrawName, finalistDrawName, semifinalistADrawName, semifinalistBDrawName]} onIndexChange={setIndex} parentIndex={index} />
            </WithModal>
          );
        }}
      />
    </FormWrapper>
  );
};
