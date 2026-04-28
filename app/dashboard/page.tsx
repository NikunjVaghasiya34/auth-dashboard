"use client";

import { useEffect, useMemo, useState } from "react";
import type { PaginationState, SortingState } from "@tanstack/react-table";
import { UserTable } from "@/components/UserTable";
import type { UsersApiResponse } from "@/types/user";

export default function DashboardPage() {
  const [rows, setRows] = useState<UsersApiResponse["users"]>([]);
  const [totalRows, setTotalRows] = useState(0);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10,
  });
  const [sorting, setSorting] = useState<SortingState>([{ id: "id", desc: false }]);

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      setDebouncedSearch(search);
      setPagination((previous) => ({ ...previous, pageIndex: 0 }));
    }, 300);

    return () => window.clearTimeout(timeout);
  }, [search]);

  const sortBy = sorting[0]?.id ?? "id";
  const order = sorting[0]?.desc ? "desc" : "asc";

  const queryString = useMemo(() => {
    const params = new URLSearchParams({
      page: String(pagination.pageIndex + 1),
      limit: String(pagination.pageSize),
      sortBy,
      order,
      search: debouncedSearch,
    });

    return params.toString();
  }, [debouncedSearch, order, pagination.pageIndex, pagination.pageSize, sortBy]);

  useEffect(() => {
    const controller = new AbortController();

    const loadUsers = async () => {
      setIsLoading(true);
      setErrorMessage("");

      try {
        const response = await fetch(`/api/users?${queryString}`, {
          signal: controller.signal,
        });

        if (!response.ok) {
          if (response.status === 401) {
            setErrorMessage("Your session has expired. Please login again.");
            return;
          }

          const body = (await response.json()) as { error?: string };
          setErrorMessage(body.error ?? "Failed to fetch users.");
          return;
        }

        const body = (await response.json()) as UsersApiResponse;
        setRows(body.users);
        setTotalRows(body.total);
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") {
          return;
        }
        setErrorMessage("Could not reach the server. Please retry.");
      } finally {
        setIsLoading(false);
      }
    };

    void loadUsers();

    return () => controller.abort();
  }, [queryString]);

  const handleLogout = async () => {
    await fetch("/api/logout", {
      method: "POST",
    });
    window.location.href = "/login";
  };

  return (
    <main className="mx-auto min-h-screen max-w-5xl px-6 py-10">
      <header className="mb-8 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>
          <p className="mt-1 text-sm text-slate-600">Protected user management view.</p>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          className="rounded-md border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
        >
          Logout
        </button>
      </header>

      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <input
          type="search"
          placeholder="Search by name or email"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          className="w-full max-w-sm rounded-md border border-slate-300 px-3 py-2 text-sm outline-none ring-blue-500 focus:ring-2"
        />
        <a href="/profile" className="text-sm font-medium text-blue-700 hover:text-blue-900">
          Go to profile
        </a>
      </div>

      {errorMessage ? (
        <div className="mb-4 rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">{errorMessage}</div>
      ) : null}

      <UserTable
        rows={rows}
        totalRows={totalRows}
        pagination={pagination}
        sorting={sorting}
        isLoading={isLoading}
        onPaginationChange={setPagination}
        onSortingChange={setSorting}
      />
    </main>
  );
}
