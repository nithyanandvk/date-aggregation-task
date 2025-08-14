function solution(dateValues) {
    const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const dateKeys = Object.keys(dateValues).sort();
    const filledValues = { ...dateValues };

    for (let i = 0; i < dateKeys.length - 1; i++) {
        const current = new Date(dateKeys[i]);
        const next = new Date(dateKeys[i + 1]);

        let gap = (next - current) / (1000 * 60 * 60 * 24);

        while (gap > 1) {
            current.setDate(current.getDate() + 1);
            const missingDate = current.toISOString().slice(0, 10);
            const prevVal = dateValues[dateKeys[i]];
            const nextVal = dateValues[dateKeys[i + 1]];
            filledValues[missingDate] = (prevVal + nextVal) / 2;
            gap--;
        }
    }

    const result = {};
    for (const [date, value] of Object.entries(filledValues)) {
        const day = daysOfWeek[new Date(date).getDay()];
        result[day] = (result[day] || 0) + value;
    }

    return result;
}

module.exports = solution;
