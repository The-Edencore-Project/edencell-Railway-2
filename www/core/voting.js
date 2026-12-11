export const VOTING_VERSION = '1.0.0';

export function tallyVotes(council) {
    const validVotes = council.filter(c => c.vote !== null);
    if (validVotes.length === 0) {
        return { completed: false, message: 'No votes cast' };
    }

    const totals = {};
    const breakdown = {};

    for (const c of validVotes) {
        const opt = c.vote;
        const w = Number.isFinite(c.weight) ? c.weight : 1.0;
        totals[opt] = (totals[opt] || 0) + w;
        breakdown[opt] = breakdown[opt] || [];
        breakdown[opt].push({ key: c.key, name: c.name, weight: w });
    }

    const sorted = Object.entries(totals).sort((a, b) => b[1] - a[1]);
    const maxScore = sorted[0][1];
    const tied = sorted.filter(s => Math.abs(s[1] - maxScore) < 0.0001);

    let winner, isTie = false;
    if (tied.length === 1) {
        winner = tied[0][0];
    } else {
        isTie = true;
        const randomIndex = Math.floor(Math.random() * tied.length);
        winner = tied[randomIndex][0];
    }

    return {
        completed: true,
        winner,
        totals,
        breakdown,
        isTie,
        participantCount: validVotes.length,
        abstentions: council.filter(c => c.vote === null).map(c => c.key)
    };
}
