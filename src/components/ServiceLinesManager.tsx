'use client'
import TagsInput from '@/components/TagsInput'
import { ServiceLine } from '@/types/profile'

interface Props {
	serviceLines: ServiceLine[]
	onChange: (sls: ServiceLine[]) => void
}

export default function ServiceLinesManager({ serviceLines, onChange }: Props) {
	const addLine = () => {
		onChange([...serviceLines, { name: '', tier1_keywords: [], tier2_keywords: [] }])
	}

	const updateLine = (index: number, key: keyof ServiceLine, value: string[]) => {
		const newLines = [...serviceLines];
		newLines[index] = { ...newLines[index], [key]: value };
		onChange(newLines);
	}

	const updateName = (index: number, name: string) => {
		const newLines = [...serviceLines];
		newLines[index].name = name;
		onChange(newLines);
	}

	const removeLine = (index: number) => {
		const newLines = [...serviceLines];
		newLines.splice(index, 1);
		onChange(newLines);
	}

	return (
		<div className="mt-6 bg-gray-50 p-4 rounded">
			<h3 className="font-semibold mb-2">Service Lines</h3>
			{serviceLines.map((sl, i) => (
				<div key={i} className="border p-3 rounded mb-3 space-y-2">
					<div className="flex items-center space-x-2 mb-2">
						<label className="w-24">Name:</label>
						<input
							className="flex-1 p-1 border rounded"
							value={sl.name}
							onChange={e => updateName(i, e.target.value)}
							placeholder="Service name"
						/>
						<button
							className="text-red-500 cursor-pointer"
							onClick={() => removeLine(i)}
						>
							Remove
						</button>
					</div>
					{/* Tier 1 Keywords */}
					<div>
						<label className="block text-sm mb-1">Tier 1 Keywords</label>
						<TagsInput
							value={sl.tier1_keywords}
							onChange={tags => updateLine(i, 'tier1_keywords', tags)}
							placeholder="Add keyword"
						/>
					</div>

					{/* Tier 2 Keywords */}
					<div>
						<label className="block text-sm mb-1">Tier 2 Keywords</label>
						<TagsInput
							value={sl.tier2_keywords}
							onChange={tags => updateLine(i, 'tier2_keywords', tags)}
							placeholder="Add keyword"
						/>
					</div>
				</div>
			))}
			<button
				onClick={addLine}
				className="mt-2 px-3 py-1 bg-blue-600 text-white rounded cursor-pointer hover:bg-blue-400"
			>
				Add Service Line
			</button>
		</div>
	)
}
