'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'

interface Props {
	onSubmit: (url: string) => Promise<void>
}

interface FormData {
	url: string
}

export default function InputForm({ onSubmit }: Props) {
	const { register, handleSubmit } = useForm<FormData>()
	const [loading, setLoading] = useState(false)

	const submit = async (data: FormData) => {
		setLoading(true)
		await onSubmit(data.url)
		setLoading(false)
	}

	return (
		<form onSubmit={handleSubmit(submit)} className="flex space-x-2">
			<input
				type="url"
				{...register('url', { required: true })}
				placeholder="https://company.com"
				className="flex-1 p-2 border rounded focus:outline-none focus:ring"
			/>
			<button
				type="submit"
				disabled={loading}
				className="px-4 py-2 bg-blue-600 text-white rounded disabled:opacity-50"
			>
				{loading ? 'Generating...' : 'Generate'}
			</button>
		</form>
	)
}
