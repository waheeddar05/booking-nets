"use client"

import { useSession } from "next-auth/react"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"

interface Config {
  configKey: string
  configValue: string
}

interface User {
  id: number
  name: string
  email: string
  role: string
  enabled: boolean
}

export default function AdminDashboard() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [users, setUsers] = useState<User[]>([])
  const [configs, setConfigs] = useState<Config[]>([])
  const [inviteEmail, setInviteEmail] = useState("")

  useEffect(() => {
    if (status === "unauthenticated" || (session && session.user?.role === "USER")) {
      router.push("/")
    } else if (session?.accessToken) {
      fetchUsers()
      fetchConfigs()
    }
  }, [status, session])

  const fetchUsers = async () => {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/admin/users`, {
      headers: { 'Authorization': `Bearer ${session?.accessToken}` }
    })
    if (res.ok) setUsers(await res.json())
  }

  const fetchConfigs = async () => {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/admin/config`, {
      headers: { 'Authorization': `Bearer ${session?.accessToken}` }
    })
    if (res.ok) setConfigs(await res.json())
  }

  const handleInvite = async (e: React.FormEvent) => {
    e.preventDefault()
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/admin/invite`, {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${session?.accessToken}` 
      },
      body: JSON.stringify({ email: inviteEmail })
    })
    if (res.ok) {
      setInviteEmail("")
      fetchUsers()
    }
  }

  const toggleUserStatus = async (id: number) => {
    await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/admin/users/${id}/toggle-status`, {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${session?.accessToken}` }
    })
    fetchUsers()
  }

  const updateConfig = async (key: string, value: string) => {
    await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/admin/config`, {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${session?.accessToken}` 
      },
      body: JSON.stringify({ key, value })
    })
    fetchConfigs()
  }

  if (status === "loading") return <div className="p-8">Loading...</div>

  return (
    <div className="mx-auto max-w-7xl p-8">
      <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>

      {session?.user?.role === "SUPER_ADMIN" && (
        <section className="mb-12">
          <h2 className="text-xl font-semibold mb-4">Invite Admin</h2>
          <form onSubmit={handleInvite} className="flex gap-4">
            <input 
              type="email" 
              value={inviteEmail} 
              onChange={(e) => setInviteEmail(e.target.value)}
              placeholder="Admin Email"
              className="flex-1 max-w-sm rounded-lg border border-zinc-300 p-2 dark:bg-zinc-900 dark:border-zinc-700"
              required
            />
            <button type="submit" className="rounded-lg bg-black px-4 py-2 text-white dark:bg-white dark:text-black">
              Invite
            </button>
          </form>
        </section>
      )}

      <section className="mb-12">
        <h2 className="text-xl font-semibold mb-4">Booking Configuration</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {['slot_duration_minutes', 'business_hours_start', 'business_hours_end'].map(key => {
            const config = configs.find(c => c.configKey === key)
            return (
              <div key={key} className="rounded-xl border border-zinc-200 p-4 dark:border-zinc-800">
                <label className="block text-sm font-medium mb-2 uppercase">{key.replace(/_/g, ' ')}</label>
                <div className="flex gap-2">
                  <input 
                    type="text" 
                    defaultValue={config?.configValue} 
                    onBlur={(e) => updateConfig(key, e.target.value)}
                    className="flex-1 rounded-lg border border-zinc-300 p-2 dark:bg-zinc-900 dark:border-zinc-700 text-sm"
                  />
                </div>
              </div>
            )
          })}
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-4">User Management</h2>
        <div className="overflow-x-auto rounded-xl border border-zinc-200 dark:border-zinc-800">
          <table className="w-full text-left text-sm">
            <thead className="bg-zinc-50 dark:bg-zinc-900">
              <tr>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Role</th>
                <th className="px-4 py-3">Status</th>
                {session?.user?.role === "SUPER_ADMIN" && <th className="px-4 py-3">Actions</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
              {users.map((user) => (
                <tr key={user.id}>
                  <td className="px-4 py-3">{user.name}</td>
                  <td className="px-4 py-3">{user.email}</td>
                  <td className="px-4 py-3">
                    <span className={`rounded-full px-2 py-0.5 text-xs ${user.role === 'SUPER_ADMIN' ? 'bg-purple-100 text-purple-700' : user.role === 'ADMIN' ? 'bg-blue-100 text-blue-700' : 'bg-zinc-100 text-zinc-700'}`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`h-2 w-2 rounded-full inline-block mr-2 ${user.enabled ? 'bg-green-500' : 'bg-red-500'}`}></span>
                    {user.enabled ? 'Enabled' : 'Disabled'}
                  </td>
                  {session?.user?.role === "SUPER_ADMIN" && (
                    <td className="px-4 py-3">
                      <button 
                        onClick={() => toggleUserStatus(user.id)}
                        className="text-xs font-medium text-blue-600 hover:underline"
                        disabled={user.email === session.user?.email}
                      >
                        {user.enabled ? 'Disable' : 'Enable'}
                      </button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}
