// 'use client';

// import type { Restaurant } from '@/types';
// import { Crown, Gift } from 'lucide-react';
// import { useLanguageStore } from '@/store/useLanguageStore';
// import { useLoyaltyQuery, useRewardsQuery } from '@/hooks/useLoyaltyQuery';
// import { tText } from '@/lib/i18n';

// export function LoyaltySummary({ restaurant }: { restaurant: Restaurant }) {
//   const locale = useLanguageStore((state) => state.locale);
//   const { data } = useLoyaltyQuery(restaurant.id);
//   const { data: rewards = [] } = useRewardsQuery(restaurant.id);

//   if (!restaurant.loyaltyEnabled || !data?.program || !data.account) return null;

//   const { program, account } = data;
//   const visitsEnabled = program.enabledTypes.includes('visits');
//   const pointsEnabled = program.enabledTypes.includes('points');
//   const visitTarget = program.visitTargetCount || account.requiredVisits;
//   const completedVisits = Math.min(account.completedVisits, visitTarget);
//   const pointRewards = rewards
//     .filter((reward) => reward.requiredPoints)
//     .sort((first, second) => first.requiredPoints! - second.requiredPoints!);
//   const nextPointsReward =
//     pointRewards.find((reward) => reward.requiredPoints! > account.currentPoints) ??
//     pointRewards.find((reward) => reward.status === 'available') ??
//     pointRewards[pointRewards.length - 1];
//   const pointsTarget = nextPointsReward?.requiredPoints ?? account.currentPoints;
//   const progress = visitsEnabled
//     ? visitTarget > 0
//       ? (completedVisits / visitTarget) * 100
//       : 0
//     : pointsTarget > 0
//       ? Math.min((account.currentPoints / pointsTarget) * 100, 100)
//       : 100;
//   const nextReward = visitsEnabled
//     ? tText(program.visitRewardDescription, locale)
//     : nextPointsReward
//       ? tText(nextPointsReward.name, locale)
//       : locale === 'ar'
//         ? 'استمر في جمع النقاط لمكافأتك التالية'
//         : 'Keep collecting points for your next reward';

//   return (
//     <section
//       className="relative overflow-hidden rounded-2xl border border-[var(--brand-primary)]/55 px-4 py-4 text-center shadow-lg sm:px-6 sm:py-5"
//       style={{
//         backgroundImage:
//           'linear-gradient(135deg, var(--brand-surface) 0%, var(--brand-surface-soft) 100%)',
//         boxShadow: '0 12px 36px rgba(0, 0, 0, .2), 0 0 24px rgba(242, 184, 91, .08)',
//       }}
//     >
//       <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(125deg,transparent_25%,rgba(255,255,255,.025)_50%,transparent_75%)]" />
//       <div className="relative">
//         <Crown className="mx-auto h-5 w-5 text-[var(--brand-primary)]" />
//         <h2 className="mt-1 text-lg font-bold text-[var(--brand-primary)] sm:text-xl">
//           {locale === 'ar' ? 'برنامج الولاء' : 'Loyalty Program'}
//         </h2>
//         <p className="text-[11px] text-[var(--brand-text-muted)]">
//           {locale === 'ar' ? 'رحلتك نحو المكافآت' : 'Your journey to rewards'}
//         </p>

//         <div className="mt-4 grid grid-cols-2 items-center">
//           <div className="flex flex-col items-center gap-2">
//             <div
//               className="grid h-24 w-24 place-items-center rounded-full p-[6px] sm:h-28 sm:w-28"
//               style={{
//                 background: `conic-gradient(from 220deg, var(--brand-primary) ${progress * 3.6}deg, var(--brand-border) 0deg)`,
//               }}
//               role="progressbar"
//               aria-label={locale === 'ar' ? 'التقدم نحو المكافأة' : 'Progress to reward'}
//               aria-valuemin={0}
//               aria-valuemax={100}
//               aria-valuenow={Math.round(progress)}
//             >
//               <div className="flex h-full w-full flex-col items-center justify-center rounded-full bg-[var(--brand-surface)]">
//                 <span className="text-2xl font-medium leading-none tabular-nums text-[var(--brand-text)] sm:text-3xl">
//                   {visitsEnabled ? completedVisits : account.currentPoints}
//                   <span className="text-sm text-[var(--brand-text-muted)]">
//                     {visitsEnabled ? `/${visitTarget}` : `/${pointsTarget}`}
//                   </span>
//                 </span>
//                 <span className="mt-1 text-[10px] text-[var(--brand-text-muted)]">
//                   {visitsEnabled
//                     ? locale === 'ar' ? 'زيارات' : 'Visits'
//                     : locale === 'ar' ? 'نقاط' : 'Points'}
//                 </span>
//               </div>
//             </div>
//             {pointsEnabled && visitsEnabled && (
//               <span className="text-[10px] font-medium text-[var(--brand-text-muted)]">
//                 {account.currentPoints} {locale === 'ar' ? 'نقطة' : 'points'}
//               </span>
//             )}
//           </div>

//           <div className="flex min-h-28 flex-col items-center justify-center border-s border-[var(--brand-border)] px-3 sm:min-h-32">
//             <Gift className="h-7 w-7 text-[var(--brand-primary)]" />
//             <span className="mt-2 text-[10px] text-[var(--brand-text-muted)] sm:text-xs">
//               {locale === 'ar' ? 'مكافأتك القادمة' : 'Your next reward'}
//             </span>
//             <strong className="mt-1 line-clamp-2 text-xs leading-5 text-[var(--brand-text)] sm:text-sm">
//               {nextReward}
//             </strong>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }