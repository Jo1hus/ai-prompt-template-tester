export const sample = {
  input: 'Explain {{ topic }} to a {{ audience }} in no more than {{ limit }} words.',
  extra: '{"topic":"DNS","audience":"beginner","limit":80}',
};
export const extraLabel = 'Template variables as JSON';
export const extension = 'txt';

export function run(input, extra) {
  const values = JSON.parse(extra);
  if (!values || Array.isArray(values) || typeof values !== 'object') throw new Error('Variables must be a JSON object.');
  if (!input.trim()) throw new Error('Enter a prompt template.');
  const used = new Set();
  const missing = new Set();
  const rendered = input.replace(/\{\{\s*([A-Za-z_]\w*)\s*\}\}/g, (whole, name) => {
    used.add(name);
    if (!Object.hasOwn(values, name)) { missing.add(name); return whole; }
    const value = values[name];
    return typeof value === 'string' ? value : JSON.stringify(value);
  });
  if (missing.size) throw new Error('Missing variables: ' + [...missing].join(', '));
  const unused = Object.keys(values).filter((key) => !used.has(key));
  return { text: rendered, note: unused.length ? 'Unused variables: ' + unused.join(', ') : '' };
}
