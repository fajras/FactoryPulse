import {animate, group, query, style, transition, trigger,} from '@angular/animations';

export const epicRouteAnimation = trigger('routeAnimations', [
  transition('* <=> *', [
    query(':enter, :leave', style({
      position: 'absolute',
      width: '100%',
      top: 0,
      left: 0,
    }), {optional: true}),

    group([
      // Leave animation
      query(':leave', [
        animate('800ms cubic-bezier(0.77, 0, 0.175, 1)', style({
          opacity: 0,
          transform: 'scale(0.95) rotateY(-10deg)',
          filter: 'blur(4px)',
        })),
      ], {optional: true}),

      // Enter animation
      query(':enter', [
        style({
          opacity: 0,
          transform: 'scale(1.05) rotateY(10deg)',
          filter: 'blur(4px)',
        }),
        animate('800ms cubic-bezier(0.77, 0, 0.175, 1)', style({
          opacity: 1,
          transform: 'scale(1) rotateY(0deg)',
          filter: 'blur(0)',
        })),
      ], {optional: true}),
    ]),
  ]),
]);
