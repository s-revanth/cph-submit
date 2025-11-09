import { handleData } from './injectedScript';
import { ContentScriptData } from './types';

describe('handleData', () => {
  it('should correctly parse the problem name from a URL with extra path segments', () => {
    document.body.innerHTML = `
      <select name="programTypeId"></select>
      <textarea id="sourceCodeTextarea"></textarea>
      <input name="submittedProblemCode" />
      <select name="submittedProblemIndex">
        <option value="A"></option>
        <option value="B"></option>
      </select>
      <button class="submit"></button>
    `;
    const data: ContentScriptData = {
      type: 'cph-submit',
      empty: false,
      problemName: '123A',
      languageId: 1,
      sourceCode: 'console.log("hello");',
      url: 'https://codeforces.com/contest/123/problem/A/extra/path',
    };
    handleData(data);
    const problemIndexEl = document.getElementsByName(
      'submittedProblemIndex',
    )[0] as HTMLSelectElement;
    expect(problemIndexEl.value).toBe('A');
  });
});
