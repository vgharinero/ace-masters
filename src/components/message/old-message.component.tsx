// import { Typography } from '@components/typography';
// import { animated, useSpring } from '@react-spring/web';
// import { useGesture } from '@use-gesture/react';
// import { clsx } from 'clsx';
// import { useEffect, useState } from 'react';
// import type { MessageProps } from './message.types';

// const Message = ({ content, user, reaction, onReaction }: MessageProps) => {
//   const [isOpen, setIsOpen] = useState(false);
//   const [props, api] = useSpring(() => ({ scale: 1 }));

//   let pressTimer: Optional<NodeJS.Timeout>;
//   const bind = useGesture({
//     onPointerDown: () => {
//       api.start({ scale: 1.05 });
//       pressTimer = setTimeout(() => {
//         navigator.vibrate?.(200);
//         setIsOpen(true);
//       }, 400);
//     },
//     onPointerUp: () => {
//       clearTimeout(pressTimer);
//       if (!isOpen) {
//         api.start({ scale: 1 });
//       }
//     },
//   });

//   useEffect(() => {
//     if (!isOpen) {
//       api.start({ scale: 1 });
//     }
//   }, [api, isOpen]);

//   // TODO: do not create one background drop filter per message, but one for all
//   return (
//     <div className="relative">
//       <animated.div
//         {...bind()}
//         style={props}
//         className={clsx(
//           'relative',
//           'w-full',
//           'px-layout-04',
//           'py-layout-03',
//           'bg-background-base',
//           'rounded-m',
//           'flex',
//           'justify-between',
//           'items-center',
//           isOpen && 'z-50',
//         )}
//       >
//         <div>
//           <Typography variant="label" size="M" color="text-content-mid">
//             {user}
//           </Typography>
//           <Typography variant="body" size="L">
//             {content}
//           </Typography>
//         </div>
//         <Typography variant="title" size="M">
//           {reaction}
//         </Typography>
//         <div
//           className={clsx(
//             'absolute',
//             'bottom-[calc(100%_+_4px)]',
//             'bg-background-high',
//             'px-layout-02',
//             'py-layout-01',
//             'rounded-m',
//             'flex',
//             'gap-layout-02',
//             !isOpen && 'hidden',
//           )}
//         >
//           {['😀', '🫡', '🤮', '💩', '🤙', '🐒'].map((emoji) => (
//             <div
//               key={emoji}
//               onClick={() => {
//                 setIsOpen(false);
//                 onReaction(emoji);
//               }}
//             >
//               <Typography variant="title" size="M">
//                 {emoji}
//               </Typography>
//             </div>
//           ))}
//         </div>
//       </animated.div>
//       <div
//         className={clsx('fixed', 'top-0', 'bottom-0', 'left-0', 'right-0', 'z-40', isOpen ? 'backdrop-blur-sm' : 'pointer-events-none')}
//         onClick={() => setIsOpen(false)}
//       />
//     </div>
//   );
// };
