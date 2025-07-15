'use client'
import { useState } from 'react'
import InputForm from '@/components/InputForm'
import ProfileCard from '@/components/ProfileCard'
import ServiceLinesManager from '@/components/ServiceLinesManager'
import { CompanyProfile } from '@/types/profile'

export default function Home() {
  const [profile, setProfile] = useState<CompanyProfile | null>(null)
  const [rawResult, setRawResult] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [showJson, setShowJson] = useState(false) // <--- toggle state

  const handleGenerate = async (url: string) => {
    setError(null)
    setRawResult(null)
    setProfile(null)
    setShowJson(false)

    if (!url) {
      setError('Please enter a valid URL.')
      return
    }

    try {
      const res = await fetch('/api/generate-profile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url }),
      })

      if (!res.ok) {
        const msg = await res.text()
        throw new Error(msg || `Status ${res.status}`)
      }

      const data = await res.json()
      setRawResult(data.result)

      const parsed = JSON.parse(data.result) as CompanyProfile
      setProfile({ ...parsed, emails: parsed.emails ?? [], poc: parsed.poc ?? '' })
    } catch (err: unknown) {
      console.error(err)
      setError(err instanceof Error ? err.message : 'Unexpected error')
    }
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(profile, null, 2));
    } catch (err) {
      console.error('Failed to copy: ', err);
    }
  };


  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold mb-6 text-center">
        Company Profile Generator
      </h1>

      {/* InputForm centered */}
      <div className="flex justify-center mb-6">
        <div className="max-w-lg w-full">
          <InputForm onSubmit={handleGenerate} />
        </div>
      </div>

      {error && (
        <p className="text-red-600 mb-4 text-center">{error}</p>
      )}

      {profile && (
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="flex flex-col">
            <ProfileCard profile={profile} onUpdate={setProfile} />
          </div>
          <ServiceLinesManager
            serviceLines={profile.service_lines}
            onChange={lines => setProfile({ ...profile, service_lines: lines })}
          />
        </div>
      )}

      {profile && rawResult && (
        <div className="mt-8 text-center">
          <button
            className=" mb-2 px-4 py-2 text-blue-600 text-center rounded cursor-pointer hover:text-blue-400"
            onClick={() => setShowJson(prev => !prev)}
          >
            {showJson ? 'Hide' : 'Show'} JSON
          </button>

          {showJson && (
            <div className="flex justify-center text-start">
              <div className="max-w-2xl w-full bg-gray-100 p-4 rounded overflow-auto">
                <div className="flex justify-end items-center mb-2">
                  <button
                    onClick={handleCopy}
                    className="px-4 py-2 text-blue-500 rounded hover:text-blue-400 cursor-pointer"
                  >
                    Copy
                  </button>
                </div>
                <pre>{JSON.stringify(profile, null, 2)}</pre>
              </div>
            </div>
          )}

        </div>
      )}
    </main>
  )
}
