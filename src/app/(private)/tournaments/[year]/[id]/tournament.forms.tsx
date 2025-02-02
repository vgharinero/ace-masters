'use client';

import { voteTournament } from '@actions/user';
import { voteTournamentSchema } from '@actions/user/schema';
import { Button } from '@components/button';
import { Typography } from '@components/typography';
import type { TournamentPlayer, Votes } from '@firebase/firestore/dto';
import { Form, FormWrapper } from '@fragments/form';
import { WithModal } from '@fragments/modal';
import { Slides } from '@fragments/slides';
import clsx from 'clsx';
import { useState, type ReactNode } from 'react';

const DoneSlide = () => (
  <div className="w-full h-full flex flex-col justify-center items-center">
    <svg width="65" height="64" viewBox="0 0 65 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M13.2998 35.6364C13.2998 35.6364 17.4141 35.6364 22.8998 44.8C22.8998 44.8 38.1468 20.8 51.6998 16"
        stroke="#0073E6"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
    <Typography variant="title" size="S">
      Listo, gracias titán
    </Typography>
  </div>
);

export const VoteForm = ({
  tid,
  year,
  title,
  subtitle,
  players,
  votes,
}: {
  tid: string;
  year: number;
  title: string;
  subtitle: ReactNode;
  players: TournamentPlayer[];
  votes?: Votes;
}) => {
  const [index, setIndex] = useState(0);

  const bindedVoteTournament = voteTournament.bind(null, tid, Number(year));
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
      {index < 4 ? (
        <Form
          action={bindedVoteTournament}
          schema={voteTournamentSchema}
          inputs={[
            { name: 'winnerDrawName', label: '¿Quién será el ganador?', options },
            { name: 'winnerNickname', label: 'Ponle un apodo', placeholder: 'Apodo del ganador' },
            { name: 'finalistDrawName', label: '¿Quién será el finalista?', options },
            { name: 'finalistNickname', label: 'Ponle un apodo', placeholder: 'Apodo del finalista' },
            { name: 'semifinalist1DrawName', label: '¿Quién será uno de los semifinalistas?', placeholder: '', options },
            { name: 'semifinalist1Nickname', label: 'Ponle un apodo', placeholder: 'Apodo del primer semifinalista' },
            { name: 'semifinalist2DrawName', label: '¿Quién será el otro semifinalista?', placeholder: '', options },
            { name: 'semifinalist2Nickname', label: 'Ponle un apodo', placeholder: 'Apodo del segundo semifinalista' },
          ]}
          defaultValues={
            votes
              ? {
                  winnerDrawName: votes.winner.draw_name,
                  winnerNickname: votes.winner.nickname,
                  finalistDrawName: votes.finalist.draw_name,
                  finalistNickname: votes.finalist.nickname,
                  semifinalist1DrawName: votes.semifinalists.draw_name_1,
                  semifinalist1Nickname: votes.semifinalists.nickname_1,
                  semifinalist2DrawName: votes.semifinalists.draw_name_2,
                  semifinalist2Nickname: votes.semifinalists.nickname_2,
                }
              : undefined
          }
          render={(
            {
              winnerDrawName,
              winnerNickname,
              finalistDrawName,
              finalistNickname,
              semifinalist1DrawName,
              semifinalist1Nickname,
              semifinalist2DrawName,
              semifinalist2Nickname,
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
                        <div className={clsx(index !== 2 && 'hidden')}>{values?.semifinalist1DrawName}</div>
                        <div className={clsx(index !== 3 && 'hidden')}>{values?.semifinalist2DrawName}</div>
                      </Typography>
                      <svg className="w-layout-06 h-layout-04 rounded-s shadow-md overflow-hidden">
                        <use className={clsx(index !== 0 && 'hidden')} href={`/flags.svg#flag-${getPlayerFlag(values?.winnerDrawName)}`} />
                        <use className={clsx(index !== 1 && 'hidden')} href={`/flags.svg#flag-${getPlayerFlag(values?.finalistDrawName)}`} />
                        <use className={clsx(index !== 2 && 'hidden')} href={`/flags.svg#flag-${getPlayerFlag(values?.semifinalist1DrawName)}`} />
                        <use className={clsx(index !== 3 && 'hidden')} href={`/flags.svg#flag-${getPlayerFlag(values?.semifinalist2DrawName)}`} />
                      </svg>
                    </div>
                    <div className={clsx(index !== 0 && 'hidden')}>{winnerNickname}</div>
                    <div className={clsx(index !== 1 && 'hidden')}>{finalistNickname}</div>
                    <div className={clsx(index !== 2 && 'hidden')}>{semifinalist1Nickname}</div>
                    <div className={clsx(index !== 3 && 'hidden')}>{semifinalist2Nickname}</div>
                    <div className="flex flex-col w-full gap-layout-02">
                      <Button
                        label="Continuar"
                        width="fill"
                        onClick={async () => {
                          if (index === 3 && values) {
                            await bindedVoteTournament({
                              winnerDrawName: values.winnerDrawName!,
                              winnerNickname: values.winnerNickname,
                              finalistDrawName: values.finalistDrawName!,
                              finalistNickname: values.finalistNickname,
                              semifinalist1DrawName: values.semifinalist1DrawName!,
                              semifinalist1Nickname: values.semifinalist1Nickname,
                              semifinalist2DrawName: values.semifinalist2DrawName!,
                              semifinalist2Nickname: values.semifinalist2Nickname,
                            });
                          }
                          hideModal();
                          setIndex((index) => index + 1);
                        }}
                      />
                      <Button
                        label="Paso mazo"
                        variant="secondary"
                        width="fill"
                        onClick={async () => {
                          if (index === 3 && values) {
                            await bindedVoteTournament({
                              winnerDrawName: values.winnerDrawName!,
                              winnerNickname: values.winnerNickname,
                              finalistDrawName: values.finalistDrawName!,
                              finalistNickname: values.finalistNickname,
                              semifinalist1DrawName: values.semifinalist1DrawName!,
                              semifinalist1Nickname: values.semifinalist1Nickname,
                              semifinalist2DrawName: values.semifinalist2DrawName!,
                              semifinalist2Nickname: values.semifinalist2Nickname,
                            });
                          }
                          hideModal();
                          setIndex((index) => index + 1);
                        }}
                      />
                    </div>
                  </div>
                )}
              >
                <Slides
                  slides={[winnerDrawName, finalistDrawName, semifinalist1DrawName, semifinalist2DrawName]}
                  onIndexChange={setIndex}
                  parentIndex={index}
                />
              </WithModal>
            );
          }}
        />
      ) : (
        <DoneSlide />
      )}
    </FormWrapper>
  );
};
