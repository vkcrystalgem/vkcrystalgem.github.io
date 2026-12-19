globalThis.MahjongWinningExamples = [
  {
    id: 'chicken',
    groups: [[0, 1, 2], [12, 13, 14], [24, 25, 26], [21, 22, 23], [30, 30]],
    seat: 28,
    prevailing: 27,
    winning: { group: 4, index: 1 },
    fan: 0,
    additional: [
      {
        groups: [[0, 1, 2], [11, 12, 13], [21, 22, 23], [28, 28, 28], [29, 29]],
        seat: 29,
        prevailing: 27,
        winning: { group: 1, index: 1 },
        fan: 0
      },
      {
        groups: [[3, 4, 5], [15, 16, 17], [23, 24, 25], [1, 1, 1], [33, 33]],
        seat: 30,
        prevailing: 27,
        winning: { group: 4, index: 1 },
        fan: 0
      }
    ]
  },
  {
    id: 'selfDraw',
    groups: [[1, 2, 3], [9, 10, 11], [13, 14, 15], [22, 23, 24], [32, 32]],
    seat: 28,
    prevailing: 27,
    winning: { group: 4, index: 1 },
    selfDraw: true,
    fan: 1,
    additional: [
      {
        groups: [[0, 1, 2], [6, 7, 8], [13, 14, 15], [19, 20, 21], [24, 24]],
        seat: 30,
        prevailing: 27,
        winning: { group: 3, index: 0 },
        selfDraw: true,
        fan: 1
      },
      {
        groups: [[3, 4, 5], [9, 10, 11], [24, 25, 26], [33, 33, 33], [30, 30]],
        seat: 29,
        prevailing: 27,
        winning: { group: 3, index: 2 },
        selfDraw: true,
        fan: 2
      }
    ]
  },
  {
    id: 'allPungs',
    groups: [[0, 0, 0], [11, 11, 11], [22, 22, 22], [26, 26, 26], [29, 29]],
    seat: 28,
    prevailing: 27,
    winning: { group: 4, index: 1 },
    fan: 3,
    additional: [
      {
        groups: [[2, 2, 2], [14, 14, 14], [32, 32, 32], [33, 33, 33], [25, 25]],
        seat: 30,
        prevailing: 27,
        winning: { group: 4, index: 1 },
        fan: 5
      },
      {
        groups: [[7, 7, 7], [9, 9, 9, 9], [22, 22, 22], [29, 29, 29], [6, 6]],
        seat: 28,
        prevailing: 27,
        kongGroup: 1,
        winning: { group: 0, index: 2 },
        selfDraw: true,
        fan: 4
      }
    ]
  },
  {
    id: 'halfFlush',
    groups: [[0, 1, 2], [2, 3, 4], [3, 4, 5], [6, 7, 8], [31, 31]],
    seat: 28,
    prevailing: 27,
    winning: { group: 4, index: 1 },
    fan: 3,
    additional: [
      {
        groups: [[9, 10, 11], [12, 13, 14], [15, 16, 17], [30, 30, 30], [32, 32]],
        seat: 30,
        prevailing: 27,
        winning: { group: 2, index: 2 },
        fan: 4
      },
      {
        groups: [[18, 19, 20], [20, 21, 22], [24, 25, 26], [27, 27, 27], [33, 33]],
        seat: 29,
        prevailing: 27,
        winning: { group: 4, index: 1 },
        selfDraw: true,
        fan: 5
      }
    ]
  },
  {
    id: 'fullFlush',
    groups: [[9, 10, 11], [11, 12, 13], [12, 13, 14], [15, 16, 17], [17, 17]],
    seat: 28,
    prevailing: 27,
    winning: { group: 4, index: 1 },
    fan: 6,
    additional: [
      {
        groups: [[18, 19, 20], [21, 22, 23], [22, 23, 24], [24, 25, 26], [18, 18]],
        seat: 27,
        prevailing: 27,
        winning: { group: 0, index: 2 },
        selfDraw: true,
        fan: 7
      },
      {
        groups: [[0, 0, 0], [2, 2, 2], [4, 4, 4], [7, 7, 7], [8, 8]],
        seat: 30,
        prevailing: 27,
        winning: { group: 4, index: 1 },
        fan: 8
      }
    ]
  },
  {
    id: 'sevenPairs',
    groups: [[0, 0], [4, 4], [9, 9], [13, 13], [20, 20], [25, 25], [31, 31]],
    seat: 28,
    prevailing: 27,
    winning: { group: 6, index: 1 },
    fan: 4,
    additional: [
      {
        groups: [[18, 18], [19, 19], [20, 20], [21, 21], [23, 23], [25, 25], [26, 26]],
        seat: 29,
        prevailing: 27,
        winning: { group: 5, index: 1 },
        fan: 8
      },
      {
        groups: [[1, 1], [8, 8], [12, 12], [19, 19], [24, 24], [28, 28], [33, 33]],
        seat: 28,
        prevailing: 27,
        winning: { group: 6, index: 1 },
        selfDraw: true,
        fan: 5
      }
    ]
  },
  {
    id: 'dragon',
    groups: [[3, 4, 5], [15, 16, 17], [18, 19, 20], [31, 31, 31], [30, 30]],
    seat: 28,
    prevailing: 27,
    winning: { group: 4, index: 1 },
    fan: 1,
    additional: [
      {
        groups: [[1, 2, 3], [12, 13, 14], [23, 24, 25], [33, 33, 33, 33], [30, 30]],
        seat: 28,
        prevailing: 27,
        kongGroup: 3,
        winning: { group: 4, index: 1 },
        fan: 1
      },
      {
        groups: [[0, 1, 2], [20, 21, 22], [31, 31, 31], [32, 32, 32], [29, 29]],
        seat: 29,
        prevailing: 27,
        winning: { group: 2, index: 2 },
        fan: 2
      }
    ]
  },
  {
    id: 'seatWind',
    groups: [[6, 7, 8], [10, 11, 12], [23, 24, 25], [28, 28, 28], [32, 32]],
    seat: 28,
    prevailing: 27,
    winning: { group: 4, index: 1 },
    fan: 1,
    additional: [
      {
        groups: [[3, 4, 5], [11, 12, 13], [21, 22, 23], [29, 29, 29], [31, 31]],
        seat: 29,
        prevailing: 27,
        winning: { group: 3, index: 2 },
        fan: 1
      },
      {
        groups: [[6, 7, 8], [9, 10, 11], [24, 25, 26], [27, 27, 27], [32, 32]],
        seat: 27,
        prevailing: 27,
        winning: { group: 1, index: 1 },
        fan: 2
      }
    ]
  },
  {
    id: 'roundWind',
    groups: [[0, 1, 2], [14, 15, 16], [19, 20, 21], [27, 27, 27], [29, 29]],
    seat: 28,
    prevailing: 27,
    winning: { group: 4, index: 1 },
    fan: 1,
    additional: [
      {
        groups: [[1, 2, 3], [13, 14, 15], [21, 22, 23], [27, 27, 27, 27], [28, 28]],
        seat: 30,
        prevailing: 27,
        kongGroup: 3,
        winning: { group: 4, index: 1 },
        fan: 1
      },
      {
        groups: [[0, 1, 2], [15, 16, 17], [27, 27, 27], [32, 32, 32], [33, 33]],
        seat: 29,
        prevailing: 27,
        winning: { group: 2, index: 2 },
        selfDraw: true,
        fan: 3
      }
    ]
  },
  {
    id: 'kongDraw',
    groups: [[0, 1, 2], [10, 11, 12], [22, 23, 24], [26, 26, 26, 26], [30, 30]],
    seat: 28,
    prevailing: 27,
    kongGroup: 3,
    winning: { group: 4, index: 1 },
    selfDraw: true,
    kongDraw: true,
    fan: 2,
    additional: [
      {
        groups: [[2, 3, 4], [9, 10, 11], [24, 25, 26], [32, 32, 32, 32], [30, 30]],
        seat: 28,
        prevailing: 27,
        kongGroup: 3,
        winning: { group: 0, index: 1 },
        selfDraw: true,
        kongDraw: true,
        fan: 3
      },
      {
        groups: [[18, 19, 20], [21, 22, 23], [24, 25, 26], [27, 27, 27, 27], [23, 23]],
        seat: 27,
        prevailing: 27,
        kongGroup: 3,
        winning: { group: 4, index: 1 },
        selfDraw: true,
        kongDraw: true,
        fan: 7
      }
    ]
  }
];
