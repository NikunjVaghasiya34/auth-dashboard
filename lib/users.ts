import type { User, UsersQueryParams } from "@/types/user";

const FIRST_NAMES = [
  "Ava",
  "Liam",
  "Noah",
  "Emma",
  "Olivia",
  "Sophia",
  "Mason",
  "Lucas",
  "Mia",
  "Ethan",
];

const LAST_NAMES = [
  "Anderson",
  "Taylor",
  "Martinez",
  "Thomas",
  "Jackson",
  "White",
  "Harris",
  "Clark",
  "Lewis",
  "Walker",
];

const buildMockUsers = (count: number): User[] => {
  return Array.from({ length: count }, (_, index) => {
    const id = index + 1;
    const firstName = FIRST_NAMES[index % FIRST_NAMES.length];
    const lastName = LAST_NAMES[index % LAST_NAMES.length];
    const name = `${firstName} ${lastName}`;
    const email = `${firstName.toLowerCase()}.${lastName.toLowerCase()}${id}@example.com`;

    return { id, name, email };
  });
};

export const MOCK_USERS: User[] = buildMockUsers(20);

export const getUsersWithQuery = ({
  page,
  limit,
  sortBy,
  order,
  search,
}: UsersQueryParams) => {
  const normalizedSearch = search.trim().toLowerCase();

  const filteredUsers = normalizedSearch
    ? MOCK_USERS.filter((user) => {
        return (
          user.name.toLowerCase().includes(normalizedSearch) ||
          user.email.toLowerCase().includes(normalizedSearch)
        );
      })
    : MOCK_USERS;

  const sortedUsers = [...filteredUsers].sort((leftUser, rightUser) => {
    const leftValue = leftUser[sortBy];
    const rightValue = rightUser[sortBy];

    if (leftValue < rightValue) {
      return order === "asc" ? -1 : 1;
    }

    if (leftValue > rightValue) {
      return order === "asc" ? 1 : -1;
    }

    return 0;
  });

  const total = sortedUsers.length;
  const totalPages = Math.max(Math.ceil(total / limit), 1);
  const safePage = Math.min(Math.max(page, 1), totalPages);
  const startIndex = (safePage - 1) * limit;
  const paginatedUsers = sortedUsers.slice(startIndex, startIndex + limit);

  return {
    users: paginatedUsers,
    total,
    page: safePage,
    limit,
    totalPages,
  };
};
