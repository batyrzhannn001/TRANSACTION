// ОБЪЯСНЕНИЕ ТРАНЗАКЦИИ простым языком. Без ИИ, ключей и сетевых запросов:
// готовые фразы выбираются по тому, какие правила сработали.
(() => {
  const { esc, when } = TRACE.u;

  // Следующий шаг проверки (один на объяснение)
  const STEPS = {
    circle: 'Проследите всю цепочку переводов и выясните, зачем деньги вернулись к первому счёту.',
    transit: 'Посмотрите, куда деньги ушли дальше, и уточните у получателя, зачем он их сразу переслал.',
    gather: 'Посмотрите, кто ещё переводил этому получателю, и проверьте, что их связывает.',
    spread: 'Посмотрите остальных получателей этого отправителя и проверьте, знаком ли он с ними.',
    amount: 'Сверьте назначение платежа: есть ли понятная причина для такой суммы.',
    speed: 'Посмотрите соседние переводы этого отправителя по времени.',
    place: 'Уточните у отправителя, сам ли он делал этот перевод и где в это время находился.',
    pair: 'Подтвердите, что отправитель действительно знает получателя и хотел перевести ему деньги.',
    other: 'Сверьте назначение платежа с отправителем.',
    none: 'Если сомнения всё же есть, сверьте назначение платежа.',
  };

  const UNUSUAL = 'Операция выбивается из привычного маршрута, времени или города';
  const FREQUENT = 'Переводов за короткое время стало слишком много';

  // Ключ — id правила. topic объединяет похожие сигналы, чтобы не повторяться.
  // Порядок строк задаёт важность: чем выше, тем раньше показываем.
  const SIGNALS = {
    circular_transfers: { topic: 'circle', text: 'Деньги как будто ходят по кругу между теми же счетами' },
    pass_through: { topic: 'transit', text: 'Крупную сумму получили и почти сразу отправили дальше' },
    young_account: { topic: 'transit', text: 'Недавно открытый счёт получил и отправил крупные суммы' },
    many_to_one: { topic: 'gather', text: 'Несколько человек или счетов скинули деньги в одно место' },
    fan_out: { topic: 'spread', text: 'С одного счёта за короткое время разослали деньги многим получателям' },
    large_amount: { topic: 'amount', text: 'Сумма заметно больше обычных переводов' },
    unusual_activity: { topic: 'amount', text: 'Сумма намного больше той, что этот отправитель переводил раньше' },
    near_threshold: { topic: 'amount', text: 'Сумма чуть-чуть не дотягивает до контрольного порога' },
    high_frequency: { topic: 'speed', text: FREQUENT },
    rapid_transfers: { topic: 'speed', text: FREQUENT },
    repeated_amount: { topic: 'speed', text: 'Одна и та же сумма повторяется несколько раз подряд' },
    geo_change: { topic: 'place', text: UNUSUAL },
    unusual_pattern: { topic: 'place', text: UNUSUAL },
    unusual_behaviour: { topic: 'place', text: UNUSUAL },
    channel_change: { topic: 'place', text: 'Перевод сделан непривычным для отправителя способом' },
    night_activity: { topic: 'place', text: 'Перевод сделан ночью' },
    new_relationship: { topic: 'pair', text: 'Раньше между этими отправителем и получателем переводов не было' },
  };
  const ORDER = Object.keys(SIGNALS);
  const UNKNOWN = { topic: 'other', text: 'Сработала дополнительная проверка — подробности ниже' };
  const NOTHING = 'Явных странностей по правилам не нашлось — выглядит как обычный перевод';

  // Принимает и объекты {id, name, points, text}, и просто строки 'large-amount'
  const normalize = (hit) => {
    const h = typeof hit === 'string' ? { id: hit } : hit || {};
    return { ...h, key: String(h.id || '').toLowerCase().replace(/-/g, '_') };
  };
  const rank = (h) => (ORDER.includes(h.key) ? ORDER.indexOf(h.key) : ORDER.length);

  function summary(tx) {
    const from = tx.sender || 'не указан', to = tx.receiver || 'не указан';
    const sum = Number.isFinite(tx.amount)
      ? tx.amount.toLocaleString('ru-RU', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : 'сумму, которая не указана,';
    const currency = tx.currency && tx.currency !== 'UNSPECIFIED' ? ` ${tx.currency}` : '';
    const date = tx.ts != null && Number.isFinite(new Date(tx.ts).getTime())
      ? ' ' + new Date(tx.ts).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' }) : '';
    const city = tx.location ? ` (город: ${tx.location})` : '';
    const route = from === to ? `Счёт ${from} перевёл сам себе` : `Со счёта ${from} на счёт ${to} перевели`;
    return `${route} ${sum}${currency}${date}${city}.`;
  }

  function technical(tx, hits) {
    const rows = hits.map((h) => `<li><b>${esc(h.name || h.id)}</b> <code>${esc(h.id)}</code>${h.points != null ? ` +${esc(h.points)}` : ''}${h.text ? `<div class="muted">${esc(h.text)}</div>` : ''}</li>`).join('');
    const raw = [['ID', tx.id], ['score', tx.score], ['level', tx.level], ['type', tx.type], ['channel', tx.channel], ['time', Number.isFinite(tx.ts) ? when(tx.ts) : '']]
      .filter(([, v]) => v !== undefined && v !== null && v !== '')
      .map(([k, v]) => `<code>${k}: ${esc(v)}</code>`).join(' ');
    return `<details><summary>Технические детали</summary>
      ${rows ? `<ul>${rows}</ul>` : '<p class="muted">Ни одно правило не сработало.</p>'}
      <div>${raw}</div></details>`;
  }

  // Возвращает готовый HTML; все данные из CSV экранируются
  function buildHumanExplanation(tx, rulesResult = tx.hits) {
    const hits = (rulesResult || []).map(normalize).sort((a, b) => rank(a) - rank(b));
    const topics = new Set(), points = [];
    for (const h of hits) {
      const s = SIGNALS[h.key] || UNKNOWN;
      if (topics.has(s.topic) || points.includes(s.text)) continue;
      topics.add(s.topic);
      points.push(s.text);
    }
    const shown = points.slice(0, 3), rest = points.length - shown.length;
    const step = STEPS[[...topics][0] || 'none'];
    return `<section class="card human-explain">
      <h2>Что произошло</h2>
      <p class="human-summary">${esc(summary(tx))}</p>
      <h3>Что показалось необычным</h3>
      ${shown.length ? `<ul>${shown.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>` : `<p>${NOTHING}.</p>`}
      ${rest > 0 ? `<p class="muted">Есть и другие сигналы (${rest}) — они в технических деталях.</p>` : ''}
      <h3>Что стоит проверить</h3>
      <p class="human-step">${step}</p>
      ${technical(tx, hits)}
      <small>Это подсказки по правилам, а не доказательство мошенничества: решение принимает человек.</small>
    </section>`;
  }

  TRACE.buildHumanExplanation = window.buildHumanExplanation = buildHumanExplanation;
})();
