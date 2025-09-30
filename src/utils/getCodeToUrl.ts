/**
 * Javascript 코드를 URL로 변환하는 함수
 * @description `node_modules` 폴더에 설치 되는 경우 명확한 디렉토리가 존재하지 않아 Worker를 연결할 수 없기 때문에 문자열 형태의 코드를 URL로 변환하는 작업을 수행합니다.
 * @param code Javascript 코드 문자열
 * @returns URL
 */
export default function getCodeToUrl(code: string) {
  if (typeof code !== 'string') throw new Error('code must be a string');

  const blob = new Blob([code], { type: 'text/javascript' });
  const url = URL.createObjectURL(blob);

  window.setTimeout(() => URL.revokeObjectURL(url));

  return url;
}