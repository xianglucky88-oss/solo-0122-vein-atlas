import { object, number, requireInput } from './input.js';
export function options(input) {
  const value = object(input, '细化设置');
  const settings = { lower: number(value.lower, 0, 254, '强阈值', true), upper: number(value.upper, 1, 254, '弱阈值', true),
    spur: number(value.spur, 0, 50, '末梢长度'), mm: number(value.mm, 0.001, 100, '像素间距') };
  requireInput(settings.lower <= settings.upper, '强阈值不得超过弱阈值');
  return settings;
}
