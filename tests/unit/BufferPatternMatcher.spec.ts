import { BufferPatternMatcher } from '../../src/BufferPatternMatcher';

describe('BufferPatternMatcher', () => {
  const matcher = new BufferPatternMatcher();
  const png = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x00]);
  const jpeg = Buffer.from([0xff, 0xd8, 0xff]);

  test('先頭がいずれかのパターンに一致すれば true', () => {
    expect(matcher.compareBuf(png, [jpeg, png.subarray(0, 4)])).toBe(true);
  });

  test('一致するパターンが無ければ false', () => {
    expect(matcher.compareBuf(png, [jpeg])).toBe(false);
  });

  test('パターンがバッファより長い場合は一致しない', () => {
    expect(matcher.compareBuf(jpeg, [Buffer.concat([jpeg, Buffer.from([0x00])])])).toBe(false);
  });

  test('patterns が null なら null', () => {
    expect(matcher.compareBuf(png, null)).toBeNull();
  });

  test('空のパターン配列なら false', () => {
    expect(matcher.compareBuf(png, [])).toBe(false);
  });

  test('比較中のエラーはログを出して再送出する', () => {
    const spy = jest.spyOn(console, 'error').mockImplementation(() => undefined);
    const broken = [{ length: 1, compare: () => { throw new Error('boom'); } }] as unknown as Buffer[];
    expect(() => matcher.compareBuf(png, broken)).toThrow('boom');
    expect(spy).toHaveBeenCalled();
    spy.mockRestore();
  });
});
