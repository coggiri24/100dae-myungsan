/**
 * Gemini API 헬퍼
 * 사용 예:
 *   const result = await askGemini('설악산에 대해 설명해줘');
 *   console.log(result);
 */
export async function askGemini(prompt, model = 'gemini-2.0-flash') {
  const res = await fetch('/api/gemini', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ prompt, model }),
  });

  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || 'Gemini 호출 실패');
  }

  const { text } = await res.json();
  return text;
}
