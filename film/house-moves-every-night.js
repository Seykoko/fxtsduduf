// THE HOUSE THAT MOVES EVERY NIGHT — 30s, 16:9
import {F, PI, fc, say, me, who, cam, bang, day, TINT, director, makeFilm} from '../engine/kit.js';

const {L, S} = director();
const OUT = PI;

S(0, 'Every night, our house moves.', {
  set: 'outside', setOpts: {place: 'desertnight'}, tint: TINT.night,
  cam: cam([5.0, 2.3, 8.8], [0, 1.5, -1.1], 42, [4.2, 2.1, 7.2], [0, 1.5, -1.5]),
  shake: t => t > .65 && t < 2.5 ? .18 + .18 * Math.abs(Math.sin(t * 9)) : 0,
  U: ({s}, T) => { const u = Math.max(0, T - .7); s.house.rotation.z = .018 * Math.sin(u * 19); s.house.rotation.x = .012 * Math.sin(u * 15); s.house.position.y = .12 * Math.sin(u * 3.1); },
  C: t => [me([0, .06, 1.15], .15, fc(F.deadpan, t, 1))]
});
S(3.1, 'At midnight, the floor begins to rumble,', {
  set: 'cottage', setOpts: {place: 'desertnight'}, tint: TINT.indoorNight,
  cam: cam([-.5, 1.55, 2.8], [.1, 1.05, -.8], 40, [-.2, 1.5, 2.2], [.2, 1.05, -1.1]),
  shake: t => t < 2.2 ? .13 : 0,
  U: ({s}, T) => s.clock(11, 59 + Math.min(1, Math.max(0, T - 3.1)) * .5),
  C: t => [me([-.9, 0, .55], .15, fc(F.worried, t, 2)), who('baba', [.85, 0, .45], -1.0, fc(F.deadpan, t, 3))]
});
S(6.1, 'and the whole building quietly travels somewhere new.', {
  set: 'outside', setOpts: {place: 'jungle'},
  cam: cam([5.4, 2.4, 9.0], [0, 1.35, -1.2], 42, [4.2, 2.1, 7.0], [0, 1.35, -1.6]),
  C: t => [me([0, .06, 1.1], .1, fc(F.wide, t, 4))]
});
S(9.1, 'By morning, we might be beside a forest,', {
  set: 'outside', setOpts: {place: 'sea'}, label: day('Morning'),
  cam: cam([4.8, 2.1, 8.0], [0, 1.35, -1.2], 40, [3.9, 2.0, 6.9], [0, 1.35, -1.6]),
  C: t => [me([0, .06, 1.1], .1, fc(F.deadpan, t, 5))]
});
S(11.9, 'a beach, or a road that was not there yesterday.', {
  set: 'outside', setOpts: {place: 'desert'},
  cam: cam([5.0, 2.3, 8.5], [0, 1.3, -1.4], 42, [3.9, 2.0, 7.0], [0, 1.3, -1.6]),
  C: t => [me([0, .06, 1.1], .1, fc(F.wide, t, 6))]
});
S(14.2, 'But there is one rule: never open the front door before sunrise.', {
  set: 'cottage', setOpts: {place: 'desertnight'}, tint: TINT.indoorNight,
  cam: cam([1.0, 1.5, 2.4], [1.5, 1.2, -1.8], 38, [.45, 1.45, 1.9], [1.5, 1.2, -1.8]),
  U: ({s}) => s.leaf(0),
  C: t => [me([1.25, 0, -.75], OUT - .2, fc(F.worried, t, 7)), who('baba', [.15, 0, -.55], .5, fc(F.deadpan, t, 8))]
});
S(17.2, 'Dad says the house is hiding us.', {
  set: 'cottage', setOpts: {place: 'desertnight'}, tint: TINT.indoorNight,
  cam: cam([-.8, 1.5, 2.4], [0, 1.0, -.5], 38, [-.3, 1.45, 2.0], [.1, 1.0, -.7]),
  C: t => [me([-.8, 0, .5], .25, fc(F.worried, t, 9)), who('baba', [.7, 0, .45], -1.0, fc(F.deadpan, t, 10))]
});
S(20.2, 'Last night, I heard someone knocking from outside.', {
  set: 'outside', setOpts: {place: 'snownight'}, tint: TINT.night,
  cam: cam([4.3, 1.55, 2.8], [0, 1.2, .7], 36, [3.8, 1.5, 2.4], [0, 1.2, .7]),
  open: () => 0, shake: t => bang(t, .65, 1.25) * .18,
  C: t => [who('postman', [0, 0, 1.45], OUT, fc(F.worried, t, 11))]
});
S(23.2, 'Then a voice whispered, “Please… let me in.', {
  set: 'outside', setOpts: {place: 'snownight'}, tint: TINT.night, dof: 8,
  cam: cam([1.8, 1.45, 3.6], [0, 1.15, 1.35], 34, [1.6, 1.4, 3.0], [0, 1.15, 1.35]),
  open: () => 0,
  C: (t, T) => [who('postman', [0, 0, 1.45], OUT, fc(F.worried, t, 12, say(T, [23.55, 26.0])), {lean: -.05, headPitch: -.08})]
});
S(26.4, 'I live here.”', {
  set: 'cottage', setOpts: {place: 'snownight'}, tint: TINT.indoorNight,
  cam: cam([-.2, 1.5, 2.6], [.9, 1.1, -1.2], 36, [.4, 1.45, 2.0], [1.0, 1.1, -1.4]),
  U: ({s}) => s.leaf(0),
  C: t => [me([.95, 0, .25], OUT - .15, fc(F.wide, t, 13)), who('baba', [-.7, 0, .2], .1, fc(F.worried, t, 14))]
});

export const film = makeFilm(L, {format: '16:9', fps: 24, end: 30.4, audio: 'vo.wav', sfx: 'sfx.wav', title: 'THE HOUSE THAT MOVES EVERY NIGHT'});

// Trigger the automatic voice-and-render workflow after removing the Google credential dependency.
