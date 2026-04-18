export interface PerformanceYear {
  year: number;
  brkChange: number;
  sp500Change: number;
}

export const performanceData: PerformanceYear[] = [
  { year: 1965, brkChange: 49.5, sp500Change: 10.0 },
  { year: 1966, brkChange: -3.4, sp500Change: -11.7 },
  { year: 1967, brkChange: 13.3, sp500Change: 30.9 },
  { year: 1968, brkChange: 77.8, sp500Change: 11.0 },
  { year: 1969, brkChange: 19.4, sp500Change: -8.4 },
  { year: 1970, brkChange: -4.6, sp500Change: 3.9 },
  { year: 1971, brkChange: 80.5, sp500Change: 14.6 },
  { year: 1972, brkChange: 8.1, sp500Change: 18.9 },
  { year: 1973, brkChange: -2.5, sp500Change: -14.8 },
  { year: 1974, brkChange: -48.7, sp500Change: -26.4 },
  { year: 1975, brkChange: 2.5, sp500Change: 37.2 },
  { year: 1976, brkChange: 129.3, sp500Change: 23.6 },
  { year: 1977, brkChange: 46.8, sp500Change: -7.4 },
  { year: 1978, brkChange: 14.5, sp500Change: 6.4 },
  { year: 1979, brkChange: 102.5, sp500Change: 18.2 },
  { year: 1980, brkChange: 32.8, sp500Change: 32.3 },
  { year: 1981, brkChange: 31.8, sp500Change: -5.0 },
  { year: 1982, brkChange: 38.4, sp500Change: 21.4 },
  { year: 1983, brkChange: 69.0, sp500Change: 22.4 },
  { year: 1984, brkChange: -2.7, sp500Change: 6.1 },
  { year: 1985, brkChange: 93.7, sp500Change: 31.6 },
  { year: 1986, brkChange: 14.2, sp500Change: 18.6 },
  { year: 1987, brkChange: 4.6, sp500Change: 5.1 },
  { year: 1988, brkChange: 59.3, sp500Change: 16.6 },
  { year: 1989, brkChange: 84.6, sp500Change: 31.7 },
  { year: 1990, brkChange: -23.1, sp500Change: -3.1 },
  { year: 1991, brkChange: 35.6, sp500Change: 30.5 },
  { year: 1992, brkChange: 29.8, sp500Change: 7.6 },
  { year: 1993, brkChange: 38.9, sp500Change: 10.1 },
  { year: 1994, brkChange: 25.0, sp500Change: 1.3 },
  { year: 1995, brkChange: 57.4, sp500Change: 37.6 },
  { year: 1996, brkChange: 6.2, sp500Change: 23.0 },
  { year: 1997, brkChange: 34.9, sp500Change: 33.4 },
  { year: 1998, brkChange: 52.2, sp500Change: 28.6 },
  { year: 1999, brkChange: -19.9, sp500Change: 21.0 },
  { year: 2000, brkChange: 26.6, sp500Change: -9.1 },
  { year: 2001, brkChange: 6.5, sp500Change: -11.9 },
  { year: 2002, brkChange: -3.8, sp500Change: -22.1 },
  { year: 2003, brkChange: 15.8, sp500Change: 28.7 },
  { year: 2004, brkChange: 4.3, sp500Change: 10.9 },
  { year: 2005, brkChange: 0.8, sp500Change: 4.9 },
  { year: 2006, brkChange: 24.1, sp500Change: 15.8 },
  { year: 2007, brkChange: 28.7, sp500Change: 5.5 },
  { year: 2008, brkChange: -31.8, sp500Change: -37.0 },
  { year: 2009, brkChange: 2.7, sp500Change: 26.5 },
  { year: 2010, brkChange: 21.4, sp500Change: 15.1 },
  { year: 2011, brkChange: -4.7, sp500Change: 2.1 },
  { year: 2012, brkChange: 16.8, sp500Change: 16.0 },
  { year: 2013, brkChange: 32.7, sp500Change: 32.4 },
  { year: 2014, brkChange: 27.0, sp500Change: 13.7 },
  { year: 2015, brkChange: -12.5, sp500Change: 1.4 },
  { year: 2016, brkChange: 23.4, sp500Change: 12.0 },
  { year: 2017, brkChange: 21.9, sp500Change: 21.8 },
  { year: 2018, brkChange: 2.8, sp500Change: -4.4 },
  { year: 2019, brkChange: 11.0, sp500Change: 31.5 },
  { year: 2020, brkChange: 2.4, sp500Change: 18.4 },
  { year: 2021, brkChange: 29.6, sp500Change: 28.7 },
  { year: 2022, brkChange: 4.0, sp500Change: -18.1 },
  { year: 2023, brkChange: 15.8, sp500Change: 26.3 },
  { year: 2024, brkChange: 25.5, sp500Change: 25.0 },
];

export function compoundReturn(data: PerformanceYear[], key: 'brkChange' | 'sp500Change'): number {
  return data.reduce((acc, row) => acc * (1 + row[key] / 100), 1);
}

export const overallBrkReturn = compoundReturn(performanceData, 'brkChange');
export const overallSP500Return = compoundReturn(performanceData, 'sp500Change');

export const yearsOutperformed = performanceData.filter(
  r => r.brkChange > r.sp500Change
).length;
