/**
 * Filters an array of users by role and active status.
 *
 * @param {Array<{ name: string, role: string, active: boolean }>} users - Users to filter
 * @param {string} role - Role to match (e.g. 'Developer', 'QA')
 * @param {boolean} [active=true] - Activity status to match; defaults to `true`
 * @returns {Array} Users matching both criteria
 */
function filterUsers(users, role, active) {
  if (!Array.isArray(users)) {
    return [];
  }

  if (typeof role !== 'string') {
    return [];
  }

  const activeStatus = active === undefined ? true : active;
  const normalizedRole = role.toLowerCase();

  return users.filter((user) => {
    return typeof user?.role === 'string'
      && user.role.toLowerCase() === normalizedRole
      && user.active === activeStatus;
  });
}

module.exports = { filterUsers };
