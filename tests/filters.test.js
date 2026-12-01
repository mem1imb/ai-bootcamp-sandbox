const { filterUsers } = require('../src/utils/filters');

const mockUsers = [
  { id: 1, name: 'Andrijana', role: 'Product Owner', active: true },
  { id: 2, name: 'Marko', role: 'Developer', active: true },
  { id: 3, name: 'Jelena', role: 'QA', active: false },
  { id: 4, name: 'Ivan', role: 'developer', active: true },
];

const names = (users) => users.map((user) => user.name);

describe('filterUsers', () => {
  // Test 1 - FAILS on the initial code (Intentional Bug 1: case-sensitive role match).
  test('matches roles case-insensitively ("Developer" and "developer")', () => {
    const results = filterUsers(mockUsers, 'Developer', true);
    expect(names(results)).toEqual(['Marko', 'Ivan']);
  });

  // Test 2 - FAILS on the initial code (Intentional Bug 2: omitted `active` is not defaulted).
  test('defaults to active users when the "active" argument is omitted', () => {
    expect(names(filterUsers(mockUsers, 'Product Owner'))).toEqual(['Andrijana']);
    expect(filterUsers(mockUsers, 'QA')).toEqual([]);
  });

  // Test 3 - PASSES on the initial code (standard exact matching).
  test('matches an exact role and explicit active status', () => {
    expect(names(filterUsers(mockUsers, 'QA', false))).toEqual(['Jelena']);
    expect(filterUsers(mockUsers, 'DevOps', true)).toEqual([]);
  });

  test('matches roles case-insensitively when query is lowercase (AC1)', () => {
    expect(names(filterUsers(mockUsers, 'developer', true))).toEqual(['Marko', 'Ivan']);
  });

  test('treats omitted active as true for Developer role (AC2)', () => {
    expect(names(filterUsers(mockUsers, 'Developer'))).toEqual(['Marko', 'Ivan']);
    expect(names(filterUsers(mockUsers, 'Developer'))).toEqual(
      names(filterUsers(mockUsers, 'Developer', true))
    );
  });

  test('returns only inactive users when active is explicitly false (AC3)', () => {
    expect(names(filterUsers(mockUsers, 'Developer', false))).toEqual([]);
    expect(names(filterUsers(mockUsers, 'QA', false))).toEqual(['Jelena']);
  });

  test('returns [] without throwing when users is not an array (AC4)', () => {
    expect(filterUsers(null, 'Developer', true)).toEqual([]);
    expect(filterUsers(undefined, 'Developer', true)).toEqual([]);
    expect(filterUsers('not-an-array', 'Developer', true)).toEqual([]);
    expect(filterUsers(42, 'Developer', true)).toEqual([]);
    expect(filterUsers({ length: 2 }, 'Developer', true)).toEqual([]);
  });

  test('returns [] for an empty users array', () => {
    expect(filterUsers([], 'Developer', true)).toEqual([]);
  });

  test('treats explicit undefined active the same as omitted/default true', () => {
    expect(names(filterUsers(mockUsers, 'Product Owner', undefined))).toEqual(['Andrijana']);
    expect(names(filterUsers(mockUsers, 'Developer', undefined))).toEqual(['Marko', 'Ivan']);
  });

  test('does not mutate the input array or user objects', () => {
    const users = [
      { id: 1, name: 'Marko', role: 'Developer', active: true },
      { id: 2, name: 'Jelena', role: 'QA', active: false },
    ];
    const snapshot = JSON.parse(JSON.stringify(users));

    filterUsers(users, 'Developer', true);

    expect(users).toEqual(snapshot);
  });

  test('preserves original order of matching users (AC1)', () => {
    const users = [
      { id: 1, name: 'First', role: 'developer', active: true },
      { id: 2, name: 'Second', role: 'Developer', active: true },
      { id: 3, name: 'Third', role: 'DEVELOPER', active: true },
    ];

    expect(names(filterUsers(users, 'Developer', true))).toEqual(['First', 'Second', 'Third']);
  });
});
