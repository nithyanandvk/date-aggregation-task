# Internship Task – Date Aggregation

This is my submission for the internship coding challenge.

## Problem Overview

We’re given a set of dates in `YYYY-MM-DD` format, each with a numeric value.
The goal is to:

1. Calculate the total for each day of the week (Monday, Tuesday, etc.).
2. Fill in missing dates by averaging the values from the previous and next available dates.
3. Return the results as an object where the keys are the day names and the values are the totals.

## Running the Code

Make sure you have [Node.js](https://nodejs.org/) installed.

Clone this repository, open a terminal in the project folder, and run:

```bash
node solution.js
```

To run the example tests:

```bash
node tests.js
```

Example

Input

```js
{
  '2020-01-01': 6,
  '2020-01-04': 12,
  '2020-01-05': 14,
  '2020-01-06': 2,
  '2020-01-07': 4
}
```

Output

```js
{ Mon: 2, Tue: 4, Wed: 6, Thu: 9, Fri: 11, Sat: 12, Sun: 14 }
```

Files

- solution.js – main implementation
- tests.js – example test cases
