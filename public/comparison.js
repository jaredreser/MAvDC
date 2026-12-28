// Pair-only context, rendered after the server accepts a vote.
export function foundingRanks(a, b, revised) {
  if (!revised) return ''
  return `<details class="stat-table ranks">
    <summary>From the original 36</summary>
    <table>
      <thead><tr><th>Character</th><th>Original</th><th>Revised</th></tr></thead>
      <tbody>${[a, b]
        .map(
          (c) => `<tr>
        <th scope="row">${c.name}</th><td>#${c.original}</td><td>#${revised[c.id]}</td>
      </tr>`
        )
        .join('')}</tbody>
    </table>
    <p>Two friends ranked 36 characters on paper. An AI review then ranked the same lineup for a surprise encounter. A specific opponent or a change of rules can still turn that order upside down.</p>
  </details>`
}
